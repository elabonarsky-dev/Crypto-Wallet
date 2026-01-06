import { z } from 'zod';

export const addressSchema = z.string().regex(/^0x[a-fA-F0-9]{40}$/, 'Invalid Ethereum address');

export const chainIdSchema = z.number().int().positive();

export const amountSchema = z.string().regex(/^\d+$/, 'Amount must be a positive integer string');

export const quoteRequestSchema = z.object({
  chainId: chainIdSchema,
  tokenIn: addressSchema,
  tokenOut: addressSchema,
  amountIn: amountSchema,
});

export type QuoteRequest = z.infer<typeof quoteRequestSchema>;

export const tokenRequestSchema = z.object({
  address: addressSchema,
  chainId: chainIdSchema,
});

export type TokenRequest = z.infer<typeof tokenRequestSchema>;

export const slippageSchema = z.number().min(0).max(50); // 0-50%

export const deadlineSchema = z.number().int().positive(); // minutes

