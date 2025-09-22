import { useState } from 'react';
import type { Card } from '../../../../shared/src/deck';
import './index.css';

interface CardProps {
	card: Card;
}

export function CardComponent({ card }: CardProps) {
	const [flipped, setFlipped] = useState(false);
	const [frontReady, setFrontReady] = useState(false);

	const handleClick = () => {
		if (flipped) {
			setFlipped(false);
			setTimeout(() => {
				setFrontReady(false);
			}, 250);
		} else {
			requestAnimationFrame(() => setFlipped(true));
			setFrontReady(true);
		}
	};

	const symbols: Record<string, string> = {
		hearts: '♥',
		diamonds: '♦',
		clubs: '♣',
		spades: '♠',
	};

	const isJoker = card.suit === 'joker';
	const isRed = card.suit === 'hearts' || card.suit === 'diamonds';

	const frontClass = `card front ${
		isJoker ? 'joker' : isRed ? 'red' : 'black'
	}`;
	const frontContent = isJoker ? (
		<>🃏</>
	) : (
		<>
			<span>{card.rank}</span>
			<span>{symbols[card.suit]}</span>
		</>
	);

	return (
		<div
			className={`card-container ${flipped ? 'flipped' : ''}`}
			onClick={handleClick}
		>
			<div className='card-inner'>
				{/* Front side */}
				{frontReady && <div className={frontClass}>{frontContent}</div>}

				{/* Back side */}
				<div className='card back'>🎴</div>
			</div>
		</div>
	);
}
