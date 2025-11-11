export class TrendsController {
    constructor(private trendService: any) {}

    async getTrends(req: any, res: any) {
        try {
            const trends = await this.trendService.fetchTrends();
            res.status(200).json(trends);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching trends', error });
        }
    }

    async getTrendById(req: any, res: any) {
        const { id } = req.params;
        try {
            const trend = await this.trendService.fetchTrendById(id);
            if (trend) {
                res.status(200).json(trend);
            } else {
                res.status(404).json({ message: 'Trend not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error fetching trend', error });
        }
    }
}