import React from 'react';

export function SizeGuide() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-4">
        <p className="font-body text-sm text-stone leading-relaxed">
          Use this table to find the size that fits you best. Our measurements are designed for an elegant, comfortable silhouette.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left font-body text-sm border-collapse">
          <thead>
            <tr className="border-b border-noir text-xs uppercase tracking-widest">
              <th className="py-4 font-medium text-noir">Size</th>
              <th className="py-4 font-medium text-noir">Bust</th>
              <th className="py-4 font-medium text-noir">Waist</th>
              <th className="py-4 font-medium text-noir">Hips</th>
            </tr>
          </thead>
          <tbody className="text-stone">
            <tr className="border-b border-linen hover:bg-smoke/30 transition-colors">
              <td className="py-4 font-medium text-noir">XS (34)</td>
              <td className="py-4">82 cm</td>
              <td className="py-4">62 cm</td>
              <td className="py-4">90 cm</td>
            </tr>
            <tr className="border-b border-linen hover:bg-smoke/30 transition-colors">
              <td className="py-4 font-medium text-noir">S (36)</td>
              <td className="py-4">86 cm</td>
              <td className="py-4">66 cm</td>
              <td className="py-4">94 cm</td>
            </tr>
            <tr className="border-b border-linen hover:bg-smoke/30 transition-colors">
              <td className="py-4 font-medium text-noir">M (38)</td>
              <td className="py-4">90 cm</td>
              <td className="py-4">70 cm</td>
              <td className="py-4">98 cm</td>
            </tr>
            <tr className="border-b border-linen hover:bg-smoke/30 transition-colors">
              <td className="py-4 font-medium text-noir">L (40)</td>
              <td className="py-4">96 cm</td>
              <td className="py-4">76 cm</td>
              <td className="py-4">104 cm</td>
            </tr>
            <tr className="border-b border-linen hover:bg-smoke/30 transition-colors">
              <td className="py-4 font-medium text-noir">XL (42)</td>
              <td className="py-4">102 cm</td>
              <td className="py-4">82 cm</td>
              <td className="py-4">110 cm</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-6 p-6 bg-smoke/50 mt-4">
        <h3 className="font-display text-lg uppercase tracking-widest text-noir">How to measure</h3>

        <div className="flex flex-col gap-4 font-body text-sm text-stone">
          <div>
            <strong className="text-noir font-medium block mb-1">Bust</strong>
            <p>Measure around the fullest part of your chest, keeping the tape level.</p>
          </div>
          <div>
            <strong className="text-noir font-medium block mb-1">Waist</strong>
            <p>Measure around the narrowest part of your natural waist.</p>
          </div>
          <div>
            <strong className="text-noir font-medium block mb-1">Hips</strong>
            <p>Stand with feet together and measure around the widest part of your hips.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
