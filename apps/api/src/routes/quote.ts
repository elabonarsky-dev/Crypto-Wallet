import { Router, Request, Response } from 'express';
import { quoteRequestSchema } from '@dex-mvp/shared';
import { getQuote } from '../services/quoteService.js';
import { ZodError } from 'zod';

export const quoteRouter = Router();

quoteRouter.get('/quote', async (req: Request, res: Response) => {
  try {
    const { chainId, tokenIn, tokenOut, amountIn } = req.query;

    // Validate input
    const validatedInput = quoteRequestSchema.parse({
      chainId: parseInt(chainId as string),
      tokenIn,
      tokenOut,
      amountIn,
    });

    // Get quote
    const quote = await getQuote(validatedInput);

    // Convert BigInt to string for JSON serialization
    res.json({
      success: true,
      data: {
        ...quote,
        blockNumber: quote.blockNumber.toString(),
      },
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.errors,
      });
    }

    console.error('Quote error:', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to get quote',
    });
  }
});

