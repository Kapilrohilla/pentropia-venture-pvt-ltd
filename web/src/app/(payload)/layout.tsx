/* Based on Payload's generated layout. Local change: wait for the request (see below). */
import config from '@payload-config'
import '@payloadcms/next/css'
import type { ServerFunctionClient } from 'payload'
import { handleServerFunctions, RootLayout } from '@payloadcms/next/layouts'
import { connection } from 'next/server'
import React, { Suspense } from 'react'

import { importMap } from './admin/importMap.js'
import './custom.scss'

type Args = {
  children: React.ReactNode
}

const serverFunction: ServerFunctionClient = async function (args) {
  'use server'
  return handleServerFunctions({
    ...args,
    config,
    importMap,
  })
}

// The site uses Cache Components, but Payload reads the clock while checking the login.
// Waiting for the request first keeps that out of Next's prerender pass.
const RequestTimeLayout = async ({ children }: Args) => {
  await connection()
  return (
    <RootLayout config={config} importMap={importMap} serverFunction={serverFunction}>
      {children}
    </RootLayout>
  )
}

const Layout = ({ children }: Args) => (
  <Suspense fallback={null}>
    <RequestTimeLayout>{children}</RequestTimeLayout>
  </Suspense>
)

export default Layout
