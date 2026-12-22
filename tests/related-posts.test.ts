import { describe, expect, it } from 'vitest'

import { getRelatedPosts } from '../src/utils/getRelatedPosts'

describe('getRelatedPosts', () => {
  const posts = [
    {
      id: 'mise',
      data: {
        title: 'mise 配置',
        date: new Date('2026-08-06T00:00:00Z'),
        tags: ['mise', 'Windows', 'PowerShell'],
        category: '技术',
      },
    },
    {
      id: 'scoop',
      data: {
        title: 'Scoop 配置',
        date: new Date('2026-08-09T00:00:00Z'),
        tags: ['Scoop', 'windows', 'powershell'],
        category: '技术',
      },
    },
    {
      id: 'openwrt',
      data: {
        title: 'OpenWrt 配置',
        date: new Date('2025-09-18T00:00:00Z'),
        tags: ['openwrt', '软路由'],
        category: '技术',
      },
    },
    {
      id: 'llama',
      data: {
        title: 'llama 配置',
        date: new Date('2026-05-13T00:00:00Z'),
        tags: ['windows', 'CUDA'],
        category: '技术',
      },
    },
  ]

  it('orders related posts by shared tags count ignoring case and falls back to same category', () => {
    const related = getRelatedPosts(posts[0], posts, 3)

    expect(related.map((p) => p.id)).toEqual(['scoop', 'llama', 'openwrt'])
  })

  it('falls back to newest posts in the same category when no tags match', () => {
    const isolated = {
      id: 'docker',
      data: {
        title: 'Docker SSL',
        date: new Date('2025-08-02T00:00:00Z'),
        tags: ['docker', 'ssl', 'x509'],
        category: '技术',
      },
    }

    const related = getRelatedPosts(isolated, [...posts, isolated], 3)

    expect(related.map((p) => p.id)).toEqual(['scoop', 'mise', 'llama'])
  })

  it('respects the result limit', () => {
    const related = getRelatedPosts(posts[0], posts, 1)

    expect(related.map((p) => p.id)).toEqual(['scoop'])
  })
})
