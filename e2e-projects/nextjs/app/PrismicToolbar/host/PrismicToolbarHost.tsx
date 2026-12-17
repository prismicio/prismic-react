"use client"

import { PrismicToolbar } from "@prismicio/react"
import { type ReactNode, useState } from "react"

export function PrismicToolbarHost(props: { repositoryName: string }): ReactNode {
	const [host, setHost] = useState("wroom.io")

	return (
		<>
			<PrismicToolbar repositoryName={props.repositoryName} host={host} />
			<button onClick={() => setHost("prismic.io")}>Use prismic.io</button>
		</>
	)
}
