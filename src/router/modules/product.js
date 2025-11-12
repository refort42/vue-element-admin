import Layout from '@/layout'

const productRouter = {
  path: '/product',
  component: Layout,
  redirect: '/product/list',
  name: 'Product',
  meta: {
    title: 'Product',
    icon: 'el-icon-goods'
  },
  children: [
    {
      path: 'list',
      component: () => import('@/views/product/list'),
      name: 'ProductList',
      meta: { title: 'Product List' }
    },
    {
      path: 'create',
      component: () => import('@/views/product/create'),
      name: 'CreateProduct',
      meta: { title: 'Create Product', noCache: true }
    }
  ]
}

export default productRouter
