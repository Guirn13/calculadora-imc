import { createRouter, createRoute } from '@tanstack/react-router'
import Home from '../pages/Home/Home'
import { Route as RootRoute } from './__root'

const indexRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: '/',
  component: Home,
})


const routeTree = RootRoute.addChildren([indexRoute])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}