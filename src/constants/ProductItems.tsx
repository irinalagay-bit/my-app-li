import {
  SecurityScanOutlined,
} from '@ant-design/icons'
import {
  HeartOutline,
} from 'antd-mobile-icons'
import React from 'react'

export interface CatalogItem {
  id: string
  title: string
  priceName: string
  price: number
  description?: string
  icon: React.ReactNode
  bgColor: string
  hoverBgColor: string
}

export const productItems: CatalogItem[] = [
  {
    id: 'snr',
    icon: <HeartOutline style={{ fontSize: 24, color: '#ff6b6b' }} />,
    title: 'СНР для Самозанятых',
    priceName: '10 тыс.',
    price: 10000,
    description: 'Специальные налоговые режимы : Инструкция для бизнеса',
    bgColor: '#fff9f0',
    hoverBgColor: '#c1edd0',
  },
  {
    id: 'ait',
    icon: <SecurityScanOutlined style={{ fontSize: 24, color: '#ff9966' }} />,
    title: 'СНР на основе упрощенной декларации',
    priceName: '10 тыс.',
    price: 10000,
    description: 'Новые правила, лимиты и ставки с 1 января 2026 года',
    bgColor: '#fff9f0',
    hoverBgColor: '#c1edd0',
  }
]
