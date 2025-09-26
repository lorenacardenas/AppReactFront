import { type AppType } from "next/dist/shared/lib/utils";
import { Geist } from "next/font/google";
import { ChakraProvider } from '@chakra-ui/react'

import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'

import "~/styles/globals.css";

const geist = Geist({
  subsets: ["latin"],
});

const queryClient = new QueryClient()

const MyApp: AppType = ({ Component, pageProps }) => {
  return (
    <QueryClientProvider client={queryClient}>
      <ChakraProvider>
        <Component {...pageProps} />
      </ChakraProvider>
    </QueryClientProvider>
  );
};

export default MyApp;
