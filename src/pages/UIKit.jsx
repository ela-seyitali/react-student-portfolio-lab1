import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import Alert from '../components/Alert';
import { motion } from 'framer-motion';

export default function UIKit() {
    return (
        <div className="min-h-screen bg-dark text-white p-8 space-y-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-7xl mx-auto"
            >
                <h1 className="text-4xl md:text-6xl font-black mb-4">
                    UI <span className="neon-text">Component Kit</span>
                </h1>
                <p className="text-gray-400 text-lg mb-12">
                    Tailwind CSS v4 ile oluşturulmuş yeniden kullanılabilir bileşenler
                </p>

                {/* --- BUTTONS --- */}
                <section className="space-y-8 p-8 glass-card mb-12">
                    <h2 className="text-2xl font-bold border-b border-white/10 pb-4">
                        Buttons
                    </h2>

                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-gray-400">Renkler</h3>
                        <div className="flex flex-wrap gap-4">
                            <Button variant="primary">Primary</Button>
                            <Button variant="secondary">Secondary</Button>
                            <Button variant="danger">Danger</Button>
                            <Button variant="ghost">Ghost</Button>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-gray-400">Boyutlar</h3>
                        <div className="flex flex-wrap items-end gap-4">
                            <Button size="sm">Small</Button>
                            <Button size="md">Medium</Button>
                            <Button size="lg">Large</Button>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-gray-400">Disabled</h3>
                        <Button variant="primary" disabled>Disabled Button</Button>
                    </div>
                </section>

                {/* --- INPUTS --- */}
                <section className="space-y-8 p-8 glass-card mb-12">
                    <h2 className="text-2xl font-bold border-b border-white/10 pb-4">
                        Inputs
                    </h2>

                    <div className="space-y-6 max-w-md">
                        <Input
                            id="ui-name"
                            label="Normal Input"
                            placeholder="Bir şey yazın..."
                        />
                        <Input
                            id="ui-err"
                            label="Hatalı Input"
                            error="Bu alan zorunludur"
                        />
                        <Input
                            id="ui-help"
                            label="Help Text"
                            type="email"
                            helpText="E-posta adresinizi girin"
                        />
                        <Input
                            id="ui-dis"
                            label="Disabled"
                            disabled
                            value="Düzenlenemez"
                        />
                    </div>
                </section>

                {/* --- CARDS --- */}
                <section className="space-y-8 p-8 glass-card mb-12">
                    <h2 className="text-2xl font-bold border-b border-white/10 pb-4">
                        Cards
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        <Card variant="elevated" title="Elevated Card">
                            Gölge ile yükseltilmiş kart.
                        </Card>
                        <Card variant="outlined" title="Outlined Card">
                            Çerçeveli kart.
                        </Card>
                        <Card variant="filled" title="Filled Card">
                            Dolgulu arka plan.
                        </Card>
                    </div>
                </section>

                {/* --- ALERTS --- */}
                <section className="space-y-8 p-8 glass-card">
                    <h2 className="text-2xl font-bold border-b border-white/10 pb-4">
                        Alerts
                    </h2>

                    <div className="space-y-4 max-w-2xl">
                        <Alert variant="info" title="Bilgi">
                            Bilgilendirme mesajı.
                        </Alert>
                        <Alert variant="success" title="Başarılı">
                            İşlem tamamlandı.
                        </Alert>
                        <Alert variant="warning" title="Uyarı">
                            Dikkat edilmesi gereken durum.
                        </Alert>
                        <Alert variant="error" title="Hata" dismissible onDismiss={() => console.log('kapatıldı')}>
                            Bir hata oluştu.
                        </Alert>
                    </div>
                </section>
            </motion.div>
        </div>
    );
}
