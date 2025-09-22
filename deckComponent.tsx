import type { Card } from '../../../../shared/src/deck';
import { CardComponent } from '../card';

interface DeckProps {
	deck: Card[];
}

export function DeckComponent({ deck }: DeckProps) {
	return (
		<div className='flex flex-wrap gap-2'>
			{deck.map(card => (
				<CardComponent key={`${card.suit}-${card.rank}`} card={card} />
			))}
		</div>
	);
}
