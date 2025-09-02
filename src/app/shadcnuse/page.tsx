import { Button } from '@/components/ui/button'
import React from 'react'

function page() {
  return (
    <main className='h-full flex items-center justify-center flex-col gap-4'>
    <div>Learning Seriously✅</div>
    
<button className='px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600'>Button</button>
<Button variant='destructive' size='sm'>ShadCN Button</Button>
    </main>
  )
}

export default page