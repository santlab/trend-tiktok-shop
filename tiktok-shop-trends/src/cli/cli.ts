import { Command } from 'commander';
import { fetchTrends, fetchProducts } from '../backend/services/aggregator';
import { createTicket } from '../backend/services/ticketService';

const program = new Command();

program
  .version('1.0.0')
  .description('CLI for interacting with TikTok Shop Trends');

program
  .command('trends')
  .description('Fetch trending products from TikTok Shop')
  .action(async () => {
    try {
      const trends = await fetchTrends();
      console.log('Trending Products:', trends);
    } catch (error) {
      console.error('Error fetching trends:', error);
    }
  });

program
  .command('products')
  .description('Fetch products from TikTok Shop')
  .action(async () => {
    try {
      const products = await fetchProducts();
      console.log('Products:', products);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  });

program
  .command('create-ticket <description>')
  .description('Create a support ticket')
  .action(async (description) => {
    try {
      const ticket = await createTicket(description);
      console.log('Ticket created:', ticket);
    } catch (error) {
      console.error('Error creating ticket:', error);
    }
  });

program.parse(process.argv);