import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Users, CreditCard, MessageSquare } from 'lucide-react';

export default function Features() {
  const features = [
    {
      title: 'Member Management',
      description: 'Track profiles, attendance, belt ranks, and fight records. Never lose track of an athlete again.',
      icon: <Users className="h-10 w-10 text-primary mb-4" />
    },
    {
      title: 'Automated Payments',
      description: 'Collect dues, manage subscriptions, and handle drop-in fees instantly. Stop chasing cash.',
      icon: <CreditCard className="h-10 w-10 text-primary mb-4" />
    },
    {
      title: 'Mass Communication',
      description: 'Message your whole gym at once. Send schedule updates, fight news, and announcements instantly.',
      icon: <MessageSquare className="h-10 w-10 text-primary mb-4" />
    }
  ];

  return (
    <section id="features" className="py-24 bg-background relative overflow-hidden">
      <div className="text-watermark top-10 left-0">FEATURES</div>
      
      <div className="container px-4 md:px-6 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-5xl font-bebas tracking-wide mb-4 uppercase"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Everything you need to <span className="text-primary">run your gym</span>
          </motion.h2>
          <motion.p 
            className="text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Throw out the spreadsheets. FightHub gives you the tools to manage your members, finances, and communication in one powerful dashboard.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-card/50 border-border/50 backdrop-blur-sm card-hover relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardHeader>
                  {feature.icon}
                  <CardTitle className="text-2xl font-bebas tracking-wide uppercase">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
