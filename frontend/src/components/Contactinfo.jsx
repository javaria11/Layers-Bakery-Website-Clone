import React from 'react';
import { Phone, Mail, CreditCard, Truck } from 'lucide-react';

export default function ContactInfo() {
  return (
    <div className="max-w-md p-8 space-y-8 mx-auto">
      {/* Free Shipping */}
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <Truck className="w-12 h-12" style={{ color: '#b09c6d' }} strokeWidth={1.5} />
        </div>
        <div>
          <h3 className="text-xl font-serif mb-1">
            Free Shipping on Orders Above{' '}
            <span style={{ color: '#b09c6d' }}>Rs. 1000</span>
          </h3>
        </div>
      </div>

      {/* Secure Payment */}
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <CreditCard className="w-12 h-12" style={{ color: '#b09c6d' }} strokeWidth={1.5} />
        </div>
        <div>
          <h3 className="text-xl font-serif">
            Secure <span style={{ color: '#b09c6d' }}>Online Payment</span>
          </h3>
        </div>
      </div>

      {/* Contact Us */}
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <Phone className="w-12 h-12" style={{ color: '#b09c6d' }} strokeWidth={1.5} />
        </div>
        <div>
          <h3 className="text-xl font-serif mb-2">
            Contact <span style={{ color: '#b09c6d' }}>Us</span>
          </h3>
          <p className="text-gray-600">042111529377</p>
        </div>
      </div>

      {/* Send Email */}
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <Mail className="w-12 h-12" style={{ color: '#b09c6d' }} strokeWidth={1.5} />
        </div>
        <div>
          <h3 className="text-xl font-serif mb-2">
            Send us an <span style={{ color: '#b09c6d' }}>Email</span>
          </h3>
          <a 
            href="mailto:info@layers.pk" 
            className="text-gray-600 transition-colors"
            style={{ hover: { color: '#b09c6d' } }}
            onMouseEnter={(e) => e.target.style.color = '#b09c6d'}
            onMouseLeave={(e) => e.target.style.color = '#4b5563'}
          >
            info@layers.pk
          </a>
        </div>
      </div>
    </div>
  );
}