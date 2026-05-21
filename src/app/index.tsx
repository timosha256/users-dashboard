import { RouterProvider } from 'react-router-dom'
import { QueryProvider } from '@/app/providers/QueryProvider'
import { ThemeProvider } from '@/app/providers/ThemeProvider'
import { NuqsProvider } from '@/app/providers/NuqsProvider'
import { router } from '@/app/router/routes'
import { TooltipProvider } from '@/shared/ui/tooltip'
import '@/app/styles/globals.css'

export function App() {
  return (
    <ThemeProvider>
      <QueryProvider>
        <NuqsProvider>
          <TooltipProvider delayDuration={150}>
            <RouterProvider router={router} />
          </TooltipProvider>
        </NuqsProvider>
      </QueryProvider>
    </ThemeProvider>
  )
}
