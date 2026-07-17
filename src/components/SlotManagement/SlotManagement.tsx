import React, { useState } from "react";
import "./SlotManagement.css";
import slotsData from "./slots.json";
import type { SlotWithSelection } from "./SlotManagement.types";

const buildInitial = (): SlotWithSelection[] => {
  const raw = slotsData.slots || [];
  return raw.map((s) => ({
    ...s,
    products: (s.products || []).map((p) => ({ ...p, selectedQty: 0 })),
  }));
};

export const SlotManagement: React.FC = () => {
  const [slots, setSlots] = useState<SlotWithSelection[]>(() => buildInitial());
  const [checkedProducts, setCheckedProducts] = useState<Map<string, boolean>>(
    new Map(),
  );

  const toggleCheck = (slotIndex: number, productIndex: number) => {
    const key = `${slotIndex}-${productIndex}`;
    const newChecked = new Map(checkedProducts);
    newChecked.set(key, !checkedProducts.get(key));
    setCheckedProducts(newChecked);
  };

  const getSlotSelectedTotal = (slotIndex: number) => {
    return (
      slots[slotIndex]?.products.reduce(
        (sum, product) => sum + product.selectedQty,
        0,
      ) ?? 0
    );
  };

  const updateSelected = (
    slotIndex: number,
    productIndex: number,
    next: number,
  ) => {
    setSlots((prev) => {
      const copy = prev.map((s) => ({
        ...s,
        products: s.products.map((p) => ({ ...p })),
      }));
      const slot = copy[slotIndex];
      const currentProduct = slot.products[productIndex];
      const currentTotal = slot.products.reduce(
        (sum, product) => sum + product.selectedQty,
        0,
      );
      const otherTotal = currentTotal - currentProduct.selectedQty;
      const maxAllowed = slot.maxQty - otherTotal;
      const clampedNext = Math.max(0, Math.min(next, maxAllowed));

      currentProduct.selectedQty = clampedNext;
      return copy;
    });
  };

  const increment = (slotIndex: number, productIndex: number) => {
    const current = slots[slotIndex].products[productIndex].selectedQty;
    const currentTotal = getSlotSelectedTotal(slotIndex);
    const slotLimit = slots[slotIndex].maxQty;

    if (currentTotal >= slotLimit) {
      return;
    }

    updateSelected(slotIndex, productIndex, current + 1);
  };

  const decrement = (slotIndex: number, productIndex: number) => {
    const current = slots[slotIndex].products[productIndex].selectedQty;
    updateSelected(slotIndex, productIndex, current - 1);
  };

  const totalChecked = Array.from(checkedProducts.values()).filter(
    (v) => v,
  ).length;
  const totalProducts = slots.reduce(
    (acc, slot) => acc + slot.products.length,
    0,
  );

  const isValidationComplete = slots.every((slot) => {
    const slotTotal = slot.products.reduce(
      (sum, product) => sum + product.selectedQty,
      0,
    );

    return slotTotal >= slot.minQty && slotTotal <= slot.maxQty;
  });

  return (
    <div className="sm-root">
      <div className="sm-header">
        <h2 className="sm-title">Catalog Search</h2>
      </div>

      <div className="sm-table-wrapper">
        <table className="sm-table">
          <thead>
            <tr>
              <th className="sm-checkbox-col">
                <input type="checkbox" />
              </th>
              <th>Product</th>
              <th>SKU</th>
              <th>Size</th>
              <th>Qty</th>
              <th>Total Price</th>
              <th>Total PR/BV</th>
            </tr>
          </thead>
          <tbody>
            {slots.map((slot, sIdx) => (
              <React.Fragment key={sIdx}>
                <tr className="sm-slot-header-row">
                  <td colSpan={7} className="sm-slot-header-cell">
                    <div className="sm-slot-header-content">
                      <span className="sm-slot-name">{slot.description}</span>
                      <span className="sm-slot-constraints">
                        Min: {slot.minQty} | Max: {slot.maxQty}
                      </span>
                      {(() => {
                        const slotTotal = getSlotSelectedTotal(sIdx);
                        const isFull = slotTotal >= slot.maxQty;
                        return (
                          <span
                            className={`sm-slot-status ${isFull ? "is-full" : ""}`}
                          >
                            {isFull
                              ? "Maximum reached"
                              : `${slot.maxQty - slotTotal} remaining`}
                          </span>
                        );
                      })()}
                    </div>
                  </td>
                </tr>
                {slot.products.map((p, pIdx) => {
                  const isChecked =
                    checkedProducts.get(`${sIdx}-${pIdx}`) || false;
                  const slotTotal = getSlotSelectedTotal(sIdx);
                  const isSlotFull = slotTotal >= slot.maxQty;
                  return (
                    <tr key={`${sIdx}-${pIdx}`} className="sm-row">
                      <td className="sm-checkbox-col">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleCheck(sIdx, pIdx)}
                        />
                      </td>
                      <td>{p.name}</td>
                      <td>{p.sku}</td>
                      <td>EA</td>
                      <td>
                        <div className="sm-stepper">
                          <button
                            className="sm-stepper-btn"
                            onClick={() => decrement(sIdx, pIdx)}
                            aria-label={`Decrease ${p.name}`}
                            disabled={p.selectedQty <= 0}
                          >
                            −
                          </button>
                          <input
                            type="number"
                            className="sm-stepper-input"
                            value={p.selectedQty}
                            onChange={(e) =>
                              updateSelected(
                                sIdx,
                                pIdx,
                                parseInt(e.target.value) || 0,
                              )
                            }
                          />
                          <button
                            className="sm-stepper-btn"
                            onClick={() => increment(sIdx, pIdx)}
                            aria-label={`Increase ${p.name}`}
                            disabled={isSlotFull}
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td>${(p.price * p.selectedQty).toFixed(2)}</td>
                      <td>{(p.price * p.selectedQty * 1.15).toFixed(2)}</td>
                    </tr>
                  );
                })}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      <div className="sm-selection-info">
        ({totalChecked}/{totalProducts}) Products Selected
      </div>

      <div className="sm-footer">
        <button className="sm-btn sm-btn-secondary">Back</button>
        <button
          className="sm-btn sm-btn-primary"
          disabled={!isValidationComplete}
        >
          Confirm
        </button>
      </div>
    </div>
  );
};
