import { type AppType } from "next/dist/shared/lib/utils";
import { Geist } from "next/font/google";
import { ChakraProvider } from '@chakra-ui/react'

import "~/styles/globals.css";

const geist = Geist({
  subsets: ["latin"],
});

const MyApp: AppType = ({ Component, pageProps }) => {
  return (
    <ChakraProvider>
      <Component {...pageProps} />
    </ChakraProvider>
  );
};

export default MyApp;
