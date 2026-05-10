// components/InvestmentCard.tsx
export default function InvestmentCard() {
    return (
        <div className="grid md:grid-cols-2 gap-8 py-20">
            <div className="bg-prestige-black-light border border-prestige-gold/20 p-10 shadow-gold-lg animate-float">
                <h3 className="text-prestige-gold font-serif text-2xl mb-4">Investissement Global</h3>
                <p className="text-white text-4xl font-bold">19 650 000 <span className="text-sm">FCFA</span></p>
                <p className="text-gray-500 italic mt-2">Soit environ 30 000 €</p>
            </div>

            <div className="bg-prestige-black-light border border-prestige-gold/20 p-10 shadow-gold-lg animate-float-reverse">
                <h3 className="text-prestige-gold font-serif text-2xl mb-4">Rentabilité Cible</h3>
                <p className="text-white text-4xl font-bold">+ 35% <span className="text-sm">Dès la 1ère session</span></p>
                <p className="text-gray-500 italic mt-2">Modèle optimisé pour Yaoundé</p>
            </div>
        </div>
    );
}