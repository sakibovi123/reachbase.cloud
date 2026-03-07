declare module '*.css' {
  const content: Record<string, string>
  export default content
}

interface Window {
  Clerk?: {
    session?: {
      getToken: () => Promise<string | null>
    }
  }
}
