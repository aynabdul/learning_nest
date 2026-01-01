import { Module } from '@nestjs/common';
import { CoffeesController } from './coffees.controller';
import { CoffeeServiceService } from './coffee-service.service';

@Module({ 
  controllers: [CoffeesController],
  providers: [CoffeeServiceService] 
})
export class CoffeesModule {}