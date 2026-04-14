export const healthRoutes = {
  check: [async (_req: any, res: any) => {
    res.json({ status: 'ok', timestamp: Date.now() });
  }],
};
