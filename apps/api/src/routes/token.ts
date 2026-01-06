import { Router, Request, Response } from 'express';
import { tokenRequestSchema } from '@dex-mvp/shared';
import { getTokenMetadata } from '../services/tokenService.js';
import { ZodError } from 'zod';

export const tokenRouter = Router();

tokenRouter.get('/token/:address', async (req: Request, res: Response) => {
  try {
    const { address } = req.params;
    const { chainId } = req.query;

    // Validate input
    const validatedInput = tokenRequestSchema.parse({
      address,
      chainId: parseInt(chainId as string),
    });

    // Get token metadata
    const tokenMetadata = await getTokenMetadata(validatedInput);

    res.json({
      success: true,
      data: tokenMetadata,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.errors,
      });
    }

    console.error('Token metadata error:', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to get token metadata',
    });
  }
});

