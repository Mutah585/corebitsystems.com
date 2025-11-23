"use client";

import React, { useMemo } from "react";
import type { JSONLD, JsonLdType } from "@/seo/jsonld/types";

interface StructuredDataProps {
  jsonLd?: JSONLD[];
}

const ALLOWED_TYPES = new Set<JsonLdType>([
  "Organization",
  "WebSite",
  "BreadcrumbList",
  "Service",
  "Product",
  "Article",
]);

const isValidSchema = (schema: JSONLD): boolean => {
  return (
    schema["@context"] === "https://schema.org" &&
    ALLOWED_TYPES.has(schema["@type"])
  );
};

export function StructuredData({ jsonLd = [] }: StructuredDataProps) {
  const scripts = useMemo(() => {
    return jsonLd
      .filter(isValidSchema)
      .map((schema, index) => {
        const json = JSON.stringify(schema);
        const id = `jsonld-${schema["@type"].toLowerCase()}-${index}`;
        return { id, json, type: schema["@type"] };
      });
  }, [jsonLd]);

  return (
    <>
      {scripts.map(({ id, json, type }) => (
        <script
          key={id}
          id={id}
          type="application/ld+json"
          data-schema-type={type}
          dangerouslySetInnerHTML={{ __html: json }}
        />
      ))}
    </>
  );
}
