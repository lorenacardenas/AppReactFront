import { Button, ButtonGroup, Card, Container, Heading, Spinner } from "@chakra-ui/react"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import ClientList from "components/entities/clientes/ClientList"
import type { NextPage } from "next"
import { useRouter } from "next/router"
import { env } from "~/env"

const Clients: NextPage = () => {
    const { data: clients, isLoading, isFetched } = useQuery({
        queryKey: ['clients'], queryFn: async () => {
            const res = await axios.get(`${env.NEXT_PUBLIC_BACKEND_BASE_URL}/clients`, { withCredentials: true })
            return res.data.data
        }
    })

    const router = useRouter()

    return (
        <Container mt={8} bg={"#eee"}>
            <Card padding={4}>
                <Heading textAlign={"center"}>Clientes</Heading>
                {isLoading ? <Spinner /> : <ClientList clients={clients} />}
                <ButtonGroup mt={6}>
                    <Button colorScheme='blue' onClick={() => { router.push("/clients/new") }}>Nuevo Cliente</Button>
                    <Button colorScheme='gray' onClick={() => { router.push("/") }}>Volver</Button>
                </ButtonGroup>
            </Card>
        </Container>
    )

}

export default Clients