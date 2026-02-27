"use client"
import { SampleProvider } from "./context/sampleProvider";

export default function layout ({children}: {children: React.ReactNode}) {
    return <SampleProvider>{children}</SampleProvider>
}