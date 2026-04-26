# Naming Conventions

Use a **domain-first, role-explicit, consistently prefixed naming scheme**. Optimize for clarity over brevity.

---

## Recommended pattern

```
<org>-<product>-<domain>-<type>
```

---

## Example (ecommerce microfrontend)

- `acme-commerce-shell`
- `acme-commerce-catalog-mfe`
- `acme-commerce-product-mfe`
- `acme-commerce-cart-mfe`
- `acme-commerce-checkout-mfe`
- `acme-commerce-user-mfe`

---

## Shared packages

- `acme-commerce-shared-ui`
- `acme-commerce-shared-state`
- `acme-commerce-shared-http`
- `acme-commerce-shared-config`

---

## Internal module/file naming

- `product.api.ts`
- `product.service.ts`
- `product.store.ts`
- `product.types.ts`

---

## Key rules

- Always include **domain name**
- Always include **role/type** (`mfe`, `shell`, `shared`)
- Keep prefixes consistent across repos
- Avoid generic names like `utils`, `common`, `helpers`

---

If you stick to this, your repo structure, CI/CD, ownership, and observability all stay predictable.
