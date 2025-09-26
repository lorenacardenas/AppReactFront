import { Button, Card, Center, Container, Flex, FormControl, FormErrorMessage, FormLabel, Heading, Input, Select } from "@chakra-ui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import type { NextPage } from "next";
import { Zen_Tokyo_Zoo } from "next/font/google";
import React from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { DevTool } from "@hookform/devtools";
import axios from "axios";
import { env } from "~/env";
import { Router, useRouter } from "next/router";
import ClientForm from "components/entities/clientes/ClientForm";


// const DOC_TYPE = ["RUC", "Cedula", "Pasaporte", "Identificacion Exterior"] as const


// const schema = z.object({
//     firstname: z.string().min(3),
//     lastname: z.string().min(3),
//     email: z.string().email("email no valido"),
//     document_type: z.enum(DOC_TYPE),
//     document_value: z.string().min(10)

// })

// export type Client = z.infer<typeof schema>


const NewClient: NextPage = () => {

    // const { register, control, reset, handleSubmit, getValues, formState: { errors } } = useForm<Client>({
    //     resolver: zodResolver(schema),
    // })

    // const router = useRouter()

    // const onSubmit = async (data: Client) => {
    //     console.log({ data })
    //     const res = await axios.post(`${env.NEXT_PUBLIC_BACKEND_BASE_URL}/clients`, data, { withCredentials: true })
    //     reset()
    //     console.log({ res })
    //     router.push("/clients")
    // }

    return (
        <Container marginTop={8}>
            <Card padding={4}>
                <Heading textAlign={"center"} marginBottom={6}>Nuevo Cliente</Heading>
                <ClientForm />
            </Card>
        </Container>
    )
}

export default NewClient