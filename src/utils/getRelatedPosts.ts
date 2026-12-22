/**
 * 根据标签重合度与分类相似度计算相关文章推荐。
 */
const normalizeTags = (tags: string | string[] | null | undefined): string[] => {
  if (!tags) return []
  const list = Array.isArray(tags) ? tags : [tags]
  return list.map((tag) => String(tag).trim().toLowerCase()).filter(Boolean)
}

const normalizeCategory = (category: string | string[] | null | undefined): string[] => {
  if (!category) return []
  const list = Array.isArray(category) ? category : [category]
  return list.map((item) => String(item).trim().toLowerCase()).filter(Boolean)
}

export interface RelatedPostCandidate {
  id: string
  data: {
    title: string
    date: Date
    tags?: string | string[] | null
    category?: string | string[] | null
  }
}

export function getRelatedPosts<T extends RelatedPostCandidate>(
  current: T,
  allPosts: T[],
  limit = 3,
): T[] {
  const currentTags = new Set(normalizeTags(current.data.tags))
  const currentCategories = new Set(normalizeCategory(current.data.category))

  return allPosts
    .filter((post) => post.id !== current.id)
    .map((post) => {
      const postTags = normalizeTags(post.data.tags)
      const sharedTags = postTags.filter((tag) => currentTags.has(tag)).length
      const postCategories = normalizeCategory(post.data.category)
      const sharedCategory = postCategories.some((cat) => currentCategories.has(cat)) ? 1 : 0
      return {
        post,
        sharedTags,
        sharedCategory,
      }
    })
    .filter((item) => item.sharedTags > 0 || item.sharedCategory > 0)
    .sort((a, b) => {
      if (b.sharedTags !== a.sharedTags) return b.sharedTags - a.sharedTags
      if (b.sharedCategory !== a.sharedCategory) return b.sharedCategory - a.sharedCategory
      return b.post.data.date.getTime() - a.post.data.date.getTime()
    })
    .slice(0, limit)
    .map((item) => item.post)
}
