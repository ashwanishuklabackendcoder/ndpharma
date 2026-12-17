import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, FlaskConical, Info, MessageCircle } from "lucide-react";
import { products } from "@/data/products";
import NotFound from "./NotFound";
import { Button } from "@/components/ui/button";
import { getProductInquiryWhatsAppUrl } from "@/lib/contact";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return <NotFound />;
  }

  return (
    <main className="min-h-screen bg-background pt-24 pb-16">
      <div className="container mx-auto px-4">
        <Link to="/products" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Products
        </Link>
        
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl overflow-hidden bg-white border border-border p-6 shadow-sm sticky top-28"
          >
            <div className="aspect-square flex items-center justify-center p-4">
              <img
                src={product.image}
                alt={product.name}
                className="max-w-full max-h-full object-contain rounded-xl"
              />
            </div>
            {product.size && (
              <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Pack Size:</span>
                <span className="bg-sage text-secondary-foreground px-3 py-1 rounded-full font-semibold">{product.size}</span>
              </div>
            )}
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className="text-xs font-semibold text-gold uppercase tracking-wider">{product.category}</span>
                <span className="text-xs text-muted-foreground">• GMP Certified</span>
              </div>
              <h1 className="font-heading text-3xl md:text-5xl font-bold text-foreground mt-1">{product.name}</h1>
              {product.hindiName && (
                <p className="text-xl font-medium text-primary mt-1">{product.hindiName}</p>
              )}
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed">{product.description}</p>
            
            {product.hindiDescription && (
              <div className="p-4 rounded-xl bg-sage/40 border border-sage/60">
                <p className="text-xs font-semibold text-gold uppercase tracking-wider mb-1">उपयोग (Hindi Description)</p>
                <p className="text-base text-foreground font-medium">{product.hindiDescription}</p>
              </div>
            )}
            
            <div className="pt-6 border-t border-border">
              <h3 className="font-heading text-xl font-semibold text-foreground mb-4">Key Benefits</h3>
              <ul className="grid sm:grid-cols-2 gap-3">
                {product.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {product.indications && product.indications.length > 0 && (
              <div className="pt-6 border-t border-border">
                <h3 className="font-heading text-xl font-semibold text-foreground mb-4 flex items-center">
                  <Info className="w-5 h-5 text-gold mr-2" />
                  Indications & Usage
                </h3>
                <div className="grid sm:grid-cols-2 gap-2">
                  {product.indications.map((indication, index) => (
                    <div key={index} className="flex items-center p-2.5 rounded-lg bg-secondary/50 text-sm text-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold mr-2.5 flex-shrink-0" />
                      {indication}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {product.composition && product.composition.length > 0 && (
              <div className="pt-6 border-t border-border">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-heading text-xl font-semibold text-foreground flex items-center">
                    <FlaskConical className="w-5 h-5 text-primary mr-2" />
                    Composition
                  </h3>
                  {product.servingSize && (
                    <span className="text-xs text-muted-foreground italic">{product.servingSize}</span>
                  )}
                </div>
                <div className="overflow-hidden rounded-xl border border-border bg-card">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-muted/50 border-b border-border text-left">
                        <th className="py-2.5 px-4 font-semibold text-foreground">Herbal Ingredient</th>
                        <th className="py-2.5 px-4 font-semibold text-foreground text-right">Quantity</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {product.composition.map((item, index) => (
                        <tr key={index} className={index % 2 === 0 ? "bg-card" : "bg-muted/20"}>
                          <td className="py-2 px-4 text-foreground font-medium">{item.name}</td>
                          <td className="py-2 px-4 text-muted-foreground text-right font-mono text-xs">{item.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {product.dosage && (
              <div className="p-4 rounded-xl bg-muted/40 border border-border text-sm text-muted-foreground">
                <strong className="text-foreground block mb-1">Dosage & Storage Instructions:</strong>
                {product.dosage}
              </div>
            )}
            
            <div className="pt-6">
              <Button asChild size="lg" className="w-full md:w-auto text-lg px-8">
                <a
                  href={getProductInquiryWhatsAppUrl(product.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Inquire About This Product
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetail;
