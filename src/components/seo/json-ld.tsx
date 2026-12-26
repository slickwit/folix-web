interface JsonLdProps {
    schema: Record<string, unknown> | Array<Record<string, unknown>>;
}

export default function JsonLd({ schema }: JsonLdProps) {
    const items = Array.isArray(schema) ? schema : [schema];

    return (
        <>
            {items.map((entry, index) => (
                <script
                    key={index}
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(entry).replace(/</g, '\\u003c'),
                    }}
                />
            ))}
        </>
    );
}
