import React, { useState } from 'react';
import { useLanguage } from '../context/language';
import GlassCard from './GlassCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useScrollReveal } from '../hooks/usePremiumEffects';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MessageCircle, Printer, Palette, BookOpen, Keyboard, Camera, FileText, Image, Check } from 'lucide-react';
import { toast } from 'sonner';

const ServicesHub = () => {
    const { t } = useLanguage();
    const [selectedService, setSelectedService] = useState(null);
    const [quantity, setQuantity] = useState('1');
    const [dialogOpen, setDialogOpen] = useState(false);
    const { elementRef: cardRef, isRevealed } = useScrollReveal({ threshold: 0.1 });

    const services = [
        { icon: Printer, name: 'Xerox (A4)', desc: '1-50 pages: Rs.3.50 | 50-100: Rs.3.00', rate: 'Rs.3.00+', id: 1, popular: true },
        { icon: Palette, name: 'Color Print', desc: 'A4 / Glossy', rate: 'Rs.15.00', id: 2 },
        { icon: BookOpen, name: 'Binding', desc: 'Spiral / Hard', rate: 'Rs.40+', id: 3 },
        { icon: Keyboard, name: 'DTP Work', desc: 'Kannada / English Typing', rate: 'Rs.30/pg', id: 4, popular: true },
        { icon: Camera, name: 'CC Camera Installation', desc: 'Setup & Configuration', rate: 'Rs.500/unit', id: 5 },
        { icon: FileText, name: 'Lamination', desc: 'A4 / ID Card', rate: 'Rs.20+', id: 6 },
        { icon: Image, name: 'Passport Photo', desc: 'Instant Digital', rate: 'Rs.50', id: 7 },
    ];

    const handleServiceClick = (service) => {
        setSelectedService(service);
        setDialogOpen(true);
    };

    const handleWhatsAppRedirect = () => {
        if (selectedService) {
            const message = `Hi, I need ${selectedService.name} service. Quantity: ${quantity}`;
            window.open(`https://wa.me/918904157461?text=${encodeURIComponent(message)}`, '_blank');
            toast.success('Opening WhatsApp...', {
                description: `Requesting ${selectedService.name}`,
                duration: 3000
            });
            setDialogOpen(false);
        }
    };

    return (
        <GlassCard
            variant="default"
            blur="lg"
            padding="none"
            ref={cardRef}
            className={`glass-morph-premium gpu-accelerated luma-glow ${isRevealed ? 'animate-fade-in-scale' : 'opacity-0'}`}
            style={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                minHeight: '520px',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            {/* Header */}
            <div style={{
                padding: 'var(--space-lg)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid var(--glass-border)'
            }}>
                <h3 className="text-responsive-lg" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                    <span className="flex items-center justify-center w-7 h-7 bg-blue-500 rounded-lg text-white icon-hover-bounce hover-scale shadow-lg">
                        <Printer className="h-4 w-4" />
                    </span>
                    <span className="text-shimmer">{t.servicesHub}</span>
                </h3>
                <Badge variant="info" className="badge-pulse glow-effect">Live Rates</Badge>
            </div>

            {/* Tabs for Pricing */}
            <Tabs defaultValue="pricing" className="w-full">
                <TabsList className="w-full rounded-none border-b border-white/10">
                    <TabsTrigger value="pricing" className="flex-1">{t.pricing}</TabsTrigger>
                    <TabsTrigger value="queue" className="flex-1">{t.queue}</TabsTrigger>
                </TabsList>

                <TabsContent value="pricing" className="mt-0">
                    {/* List Items */}
                    <div style={{ padding: 'var(--space-md) var(--space-lg)', flex: 1, overflowY: 'auto', maxHeight: '320px' }}>
                        {services.map(service => {
                            const IconComponent = service.icon;
                            return (
                                <div
                                    key={service.id}
                                    onClick={() => handleServiceClick(service)}
                                    className="grid cursor-pointer transition-all duration-200 hover:bg-white/10 hover:scale-[1.01] rounded-lg -mx-2 px-2 ripple-container hover-lift-subtle stagger-item"
                                    style={{
                                        gridTemplateColumns: '2fr 1fr',
                                        padding: 'var(--space-md)',
                                        borderBottom: '1px solid rgba(255,255,255,0.05)',
                                        alignItems: 'center',
                                    }}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/10 icon-hover-rotate hover-scale">
                                            <IconComponent className="h-4 w-4 text-blue-400" />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="font-semibold text-sm flex items-center gap-2">
                                                {service.name}
                                                {service.popular && <Badge variant="warning" className="text-[10px] px-1.5 py-0">Popular</Badge>}
                                            </span>
                                            <span className="hide-mobile text-xs opacity-60">{service.desc}</span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <Badge variant="glass" className="font-bold text-blue-400">{service.rate}</Badge>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </TabsContent>

                <TabsContent value="queue" className="mt-0 p-6">
                    <div className="text-center py-8 opacity-60">
                        <Check className="h-12 w-12 mx-auto mb-3 text-green-400" />
                        <p className="font-semibold">No items in queue</p>
                        <p className="text-sm">All services are available immediately</p>
                    </div>
                </TabsContent>
            </Tabs>

            {/* Footer */}
            <div style={{
                padding: 'var(--space-md) var(--space-lg)',
                borderTop: '1px solid var(--glass-border)',
                background: 'rgba(37, 211, 102, 0.05)',
                marginTop: 'auto'
            }}>
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogTrigger asChild>
                        <Button
                            variant="whatsapp"
                            className="w-full btn-premium ripple-container hover-lift-subtle"
                            onClick={() => setSelectedService(null)}
                        >
                            <MessageCircle className="h-4 w-4" />
                            {t.requestService}
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                                {selectedService ? (
                                    <>
                                        <selectedService.icon className="h-5 w-5 text-blue-400" />
                                        {selectedService.name}
                                    </>
                                ) : (
                                    'Request a Service'
                                )}
                            </DialogTitle>
                            <DialogDescription>
                                {selectedService
                                    ? `Rate: ${selectedService.rate} - ${selectedService.desc}`
                                    : 'Select a service from the list or continue to WhatsApp'
                                }
                            </DialogDescription>
                        </DialogHeader>

                        {selectedService && (
                            <div className="grid gap-4 py-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="quantity">Quantity / Pages</Label>
                                    <Input
                                        id="quantity"
                                        type="number"
                                        min="1"
                                        value={quantity}
                                        onChange={(e) => setQuantity(e.target.value)}
                                        placeholder="Enter quantity"
                                    />
                                </div>
                                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                                    <p className="text-sm opacity-70">Estimated: <span className="font-bold text-green-400">{selectedService.rate}</span></p>
                                    <p className="text-xs opacity-50 mt-1">Final price confirmed on WhatsApp</p>
                                </div>
                            </div>
                        )}

                        <DialogFooter>
                            <Button variant="ghost" onClick={() => setDialogOpen(false)}>Cancel</Button>
                            <Button variant="whatsapp" onClick={handleWhatsAppRedirect}>
                                <MessageCircle className="h-4 w-4" />
                                Continue to WhatsApp
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

        </GlassCard>
    );
};

export default ServicesHub;
