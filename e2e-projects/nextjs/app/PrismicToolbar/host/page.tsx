import type { ReactNode } from "react"

import { createClient } from "@/prismicio"

import { PrismicToolbarHost } from "./PrismicToolbarHost"

export default async function Page(): Promise<ReactNode> {
	const client = await createClient()

	return <PrismicToolbarHost repositoryName={client.repositoryName} />
}
