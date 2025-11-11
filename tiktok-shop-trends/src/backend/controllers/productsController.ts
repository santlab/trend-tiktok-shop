export class ProductsController {
    constructor(private productService: any) {}

    async getProducts(req: any, res: any) {
        try {
            const products = await this.productService.fetchProducts();
            res.status(200).json(products);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching products', error });
        }
    }

    async getProductById(req: any, res: any) {
        const { id } = req.params;
        try {
            const product = await this.productService.fetchProductById(id);
            if (product) {
                res.status(200).json(product);
            } else {
                res.status(404).json({ message: 'Product not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error fetching product', error });
        }
    }
}