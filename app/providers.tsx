// app/providers.tsx
'use client'

import {HeroUIProvider} from '@heroui/react'
import { useRouter } from 'next/router'

export function Providers({children}: { children: React.ReactNode }) {
 const router = useRouter();
  return (

    

    <HeroUIProvider>
      {children}
    </HeroUIProvider>
  )
}