// deck.ts

export type Suit = 'hearts' | 'diamonds' | 'clubs' | 'spades' | 'joker';
export type Rank =
	| 'A'
	| '2'
	| '3'
	| '4'
	| '5'
	| '6'
	| '7'
	| '8'
	| '9'
	| '10'
	| 'J'
	| 'Q'
	| 'K'
	| 'joker';

export interface Card {
	suit: Suit;
	rank: Rank;
}

export class Deck {
	private cards: Card[];

	constructor(remove: Card[] = [], add: Card[] = []) {
		// start with base 52 + 2 jokers
		this.cards = Deck.createBaseDeck();

		// remove specified cards
		this.cards = this.cards.filter(
			card => !remove.some(r => r.suit === card.suit && r.rank === card.rank)
		);

		// add extra cards if needed
		this.cards.push(...add);
	}

	/** Standard 52 + 2 jokers */
	private static createBaseDeck(): Card[] {
		const suits: Suit[] = ['hearts', 'diamonds', 'clubs', 'spades'];
		const ranks: Rank[] = [
			'A',
			'2',
			'3',
			'4',
			'5',
			'6',
			'7',
			'8',
			'9',
			'10',
			'J',
			'Q',
			'K',
		];

		const base = suits.flatMap(suit => ranks.map(rank => ({ suit, rank })));

		// add jokers
		base.push({ suit: 'joker', rank: 'A' });
		base.push({ suit: 'joker', rank: '2' });

		return base;
	}

	/** Shuffle te deck */
	shuffle(): void {
		for (let i = this.cards.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
		}
	}

	/** Draw n cards (default 1) */
	draw(n = 1): Card[] {
		return this.cards.splice(0, n);
	}

	/** Peek without drawing */
	peek(n = 1): Card[] {
		return this.cards.slice(0, n);
	}

	/** Cards left in the deck */
	count(): number {
		return this.cards.length;
	}

	/** Get a copy of current deck */
	getCards(): Card[] {
		return [...this.cards];
	}
}
