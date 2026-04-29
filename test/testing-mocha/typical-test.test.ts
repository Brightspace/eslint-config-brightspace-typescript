import { strict as assert } from 'node:assert';

interface Calculator {
	add(a: number, b: number): number;
}

class SimpleCalculator implements Calculator {

	add(a: number, b: number): number {
		return a + b;
	}

}

describe('SimpleCalculator', () => {

	it('adds two numbers synchronously', () => {
		const calc = new SimpleCalculator();
		assert.equal(calc.add(1, 2), 3);
	});

	it('adds two numbers asynchronously', async() => {
		const calc = new SimpleCalculator();
		const result = await Promise.resolve(calc.add(2, 3));
		assert.equal(result, 5);
	});

});
