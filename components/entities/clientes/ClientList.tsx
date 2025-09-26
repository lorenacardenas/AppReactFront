import { background, Card, Flex, Text } from "@chakra-ui/react";
import React from "react";
import type { Client } from "./ClientForm";
import { useRouter } from "next/router";



interface ClientFromDB extends Client {
    _id: string
}

interface Props {
    clients: ClientFromDB[]
}

const ClientList = ({clients}: Props) =>{
    const router = useRouter()
    return (
        <Flex flexDirection="column" gap={2} mt={4}>
            {clients.map(c => (
                <Card key={c._id} px={2} py={4} cursor="pointer" _hover={{backgroundColor:"gray.300", color: "#222", transition: "1s background-color ease-out"}}
                onClick={ ()=> router.push(`/clients/${c._id}`)}>
                    <Text>{c.firstname}</Text>
                </Card>
            ))}

        </Flex>
    )
}

export default ClientList