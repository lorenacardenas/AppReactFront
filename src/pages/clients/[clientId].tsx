import { Card, Container, Heading } from "@chakra-ui/react";
import type { NextPage } from "next";
import ClientForm from "components/entities/clientes/ClientForm";
import { useRouter } from "next/router";

const EditClient: NextPage = () => {
 
    const router = useRouter()

    console.log("editar cliente")
    console.log({router})
    return (
        <Container mt={8}>
            <Card p={4}>
                <Heading textAlign={"center"} mb={6}>Editar Cliente</Heading>
                <ClientForm clientId={router.query.clientId as string} />
            </Card>
        </Container>
    )
}

export default EditClient