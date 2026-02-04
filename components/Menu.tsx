"use client";

import { motion } from "framer-motion";

const MENU_ITEMS = [
    {
        title: "Ceremonial Matcha",
        description: "Stone-ground, vibrant green. The pure experience.",
        price: "€8.50"
    },
    {
        title: "Matcha Latte",
        description: "Organic oat or coconut milk. Creamy jade perfection.",
        price: "€6.50"
    },
    {
        title: "Houjicha Latte",
        description: "Toasted green tea, notes of caramel and cocoa.",
        price: "€6.00"
    },
    {
        title: "Iced Strawberry",
        description: "Layered fusion of house-made strawberry purée and earth.",
        price: "€7.50"
    }
];

export default function Menu() {
    return (
        <section className="min-h-screen flex items-center justify-center bg-zen-bg/90 backdrop-blur-sm p-4 md:p-12">
            <div className="max-w-4xl w-full">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="font-serif text-5xl md:text-7xl text-zen-green mb-4">The Menu</h2>
                    <div className="h-px w-24 bg-zen-gold mx-auto" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                    {MENU_ITEMS.map((item, i) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className="group cursor-default"
                        >
                            <div className="flex justify-between items-baseline border-b border-zen-green/20 pb-2 mb-3">
                                <h3 className="font-serif text-2xl md:text-3xl text-zen-green group-hover:text-zen-green/80 transition-colors">
                                    {item.title}
                                </h3>
                                <span className="font-sans text-zen-gold text-lg">{item.price}</span>
                            </div>
                            <p className="font-sans text-zen-green/70 leading-relaxed max-w-sm">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="text-center mt-24"
                >
                    <button className="px-8 py-3 bg-zen-green text-zen-bg font-sans tracking-widest text-sm uppercase hover:bg-zen-green/90 transition-all transform hover:scale-105">
                        Order Online
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
