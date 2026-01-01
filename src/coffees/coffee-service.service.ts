import { Injectable, NotFoundException } from '@nestjs/common';
import { coffee } from './entities/coffee.entity';

@Injectable()
export class CoffeeServiceService {
    private coffees: coffee[] = [
        {        
            id: 1,
            name: 'shipwreck roast',
            brand: 'buddy brew',
            flavors: ["vanilla", "chocolate"]
        }
    ]

  findAll() {
    return this.coffees;
  }

  findOne(id: string) {
    return this.coffees.find(item => item.id === +id);
  }

  create(createCoffeeDto: any) {
    this.coffees.push(createCoffeeDto);
  }

  update(id: string, updateCoffeeDto: any) {
    const existingCoffee = this.findOne(id);
    if (existingCoffee) {
        throw new NotFoundException(`Coffee #${id} not found`);
    }
  }

  remove(id: string) {
    const coffeeIndex = this.coffees.findIndex(item => item.id === +id);
    if (coffeeIndex >= 0) {
      this.coffees.splice(coffeeIndex, 1);
    }
  }
}
