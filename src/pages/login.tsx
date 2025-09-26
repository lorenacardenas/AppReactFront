import { Button, ButtonGroup, Center, Container, FormControl, FormErrorMessage, FormLabel, Heading, Input } from "@chakra-ui/react";
import { Card, CardHeader, CardBody, CardFooter } from '@chakra-ui/react'
import type { NextPage } from "next";
import { useForm } from "react-hook-form";

import axios from 'axios'
import { env } from "~/env";
import { useRouter } from "next/router";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";


const schema = z.object({
    email: z.string().email("Ingrese email valido"),
    code: z.string().length(6, "El codigo debe tener 6 caracteres")
        .regex(/^\d+$/, "El codigo debe tener solo numeros")

})

type FieldValues = z.infer<typeof schema>


const Login: NextPage = () => {

    const { register, handleSubmit, getValues, formState: { errors } } = useForm<FieldValues>({
        resolver: zodResolver(schema),
        defaultValues: { email: "lorena.cardenas.soliz@gmail.com" }
    })

    const router = useRouter()

    const onSubmit = () => {
        const { email, code } = getValues()
        axios.post(`${env.NEXT_PUBLIC_BACKEND_BASE_URL}/auth/login/${email}`, { code }, { withCredentials: true })
            .then(({ data }) => {
                router.push('/')
            })
            .catch(console.log)
    }

    const onError = () => {
        console.log({ errors })
    }

    return (
        <Container marginTop={10}>
            <Heading textAlign="center">Iniciar Sesion</Heading>
            <Card padding={3}>
                <form onSubmit={handleSubmit(onSubmit, onError)}>
                    <FormControl marginBottom={5} isInvalid={!!errors.email}>
                        <FormLabel>Email</FormLabel>
                        <Input type='text' placeholder="Ingresa tu email" {...register("email")} />
                        <FormErrorMessage>{errors.email?.message}</FormErrorMessage>
                    </FormControl>
                    <FormControl isInvalid={!!errors.code}>
                        <FormLabel>Codigo</FormLabel>
                        <Input type='text' placeholder="Ingresa tu codigo" {...register("code")} />
                        <FormErrorMessage>{errors.code?.message}</FormErrorMessage>
                    </FormControl>
                    <ButtonGroup marginTop={5}>
                        <Button type="submit">Iniciar sesion</Button>
                        <Button onClick={() => {
                            // const email = getValues("email")
                            // axios.post(`${env.NEXT_PUBLIC_BACKEND_BASE_URL}/auth/login/${email}/code`)
                        }}>Quiero un codigo</Button>
                    </ButtonGroup>
                </form>
            </Card>

        </Container>
    )
}

export default Login