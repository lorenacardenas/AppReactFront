import { Box, Button, ButtonGroup, Card, Center, Container, Flex, FormControl, FormErrorMessage, FormLabel, Heading, Input, Select, Spinner } from "@chakra-ui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { DevTool } from "@hookform/devtools";
import axios from "axios";
import { env } from "~/env";
import { useRouter } from "next/router";

const DOC_TYPE = ["RUC", "Cedula", "Pasaporte", "Identificacion Exterior"] as const


const schema = z.object({
    firstname: z.string().min(3),
    lastname: z.string().min(3),
    email: z.string().email("email no valido"),
    document_type: z.enum(DOC_TYPE),
    document_value: z.string().min(10)

})

export type Client = z.infer<typeof schema>

interface Props {
    clientId?: string
}

const ClientForm = ({ clientId }: Props) => {
    const { register, control, reset, handleSubmit, getValues, formState: { errors, isLoading } } = useForm<Client>({
        resolver: zodResolver(schema),
        defaultValues: async () => {
            if (!clientId) return {}
            const { data } = await axios.get(`${env.NEXT_PUBLIC_BACKEND_BASE_URL}/clients/${clientId}`, { withCredentials: true })
            return data.data
        }
    })

    const router = useRouter()

    const onSubmit = async (data: Client) => {
        const PARAMS = !!clientId ? `/${clientId}` : ""
        console.log({ data })
        const res = await axios(`${env.NEXT_PUBLIC_BACKEND_BASE_URL}/clients${PARAMS}`,
        {
            method: !!clientId ? "PUT" : "POST",
            data, 
            withCredentials: true
        } )
        reset()
        router.push("/clients")
    }

    if (isLoading) {
        return (
            <Box height={10}>
                <Spinner alignSelf={"center"}></Spinner>
            </Box>
        )
    }

    return (

        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                <FormControl marginBottom={5} isInvalid={!!errors.firstname}>
                    <FormLabel>Nombre</FormLabel>
                    <Input type='text' placeholder="Nombre" {...register("firstname")} />
                    <FormErrorMessage>{errors.firstname?.message}</FormErrorMessage>
                </FormControl>
                <FormControl marginBottom={5} isInvalid={!!errors.lastname}>
                    <FormLabel>Apellido</FormLabel>
                    <Input type='text' placeholder="Apellido" {...register("lastname")} />
                    <FormErrorMessage>{errors.lastname?.message}</FormErrorMessage>
                </FormControl>
                <FormControl marginBottom={5} isInvalid={!!errors.email}>
                    <FormLabel>Email</FormLabel>
                    <Input type='text' placeholder="Ingresa tu email" {...register("email")} />
                    <FormErrorMessage>{errors.email?.message}</FormErrorMessage>
                </FormControl>
                <Flex gap={3}>
                    <FormControl flex={8}>
                        <FormLabel>Tipo de Documento</FormLabel>
                        <Select placeholder='Select option' {...register("document_type")}>
                            {DOC_TYPE.map(dt => (
                                <option key={dt} value={dt}>{dt}</option>
                            ))}
                        </Select>
                    </FormControl>
                    <FormControl flex={6} marginBottom={5} isInvalid={!!errors.document_value}>
                        <FormLabel>Documento</FormLabel>
                        <Input type='text' placeholder="Documento" {...register("document_value")} />
                        <FormErrorMessage>{errors.document_value?.message}</FormErrorMessage>
                    </FormControl>
                </Flex>
                <ButtonGroup>
                    <Button colorScheme='purple' type="submit">
                        {!!clientId ? "Guardar cambios" : "Crear"}
                    </Button>
                    <Button colorScheme='gray' onClick={() => { router.push("/clients") }}>Volver</Button>
                </ButtonGroup>
            </form>
            <DevTool control={control} />
        </>

    )
}

export default ClientForm