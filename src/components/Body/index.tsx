import { Box } from '@chakra-ui/react'

interface Props {
  children: React.ReactNode
}

export default function Body({ children }: Readonly<Props>) {
  return (
    <Box
      fontFamily="'Poppins', system-ui, sans-serif"
      color="green.800"
      w="full"
      minH="100vh"
      bg="green.50"
      pt={20}
      display="flex"
      flexDirection="column"
    >
      {children}
    </Box>
  )
}
