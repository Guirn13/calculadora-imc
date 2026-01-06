import Body from '@/components/Body'
import Calculator from '@/components/Calculator'
import ClassifyImc from '@/components/ClassifyImc'
import { useState } from 'react'

export function Home() {
  const [imc, setImc] = useState<number | null>(null)

  return (
    <Body>
      <Calculator calculatorOnchange={setImc} />
      <ClassifyImc imc={imc ?? 0} />
    </Body>
  )
}

export default Home
