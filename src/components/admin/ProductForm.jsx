import { useForm } from 'react-hook-form'

const CATEGORIES = ['perros', 'gatos', 'aves', 'peces']

export default function ProductForm({ defaultValues, onSubmit, onCancel, isSubmitting }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: defaultValues ?? {},
  })

  return (
    <form className="product-form" onSubmit={handleSubmit(onSubmit)}>
      <div className="form-row">
        <label>Emoji</label>
        <input {...register('emoji', { required: true })} placeholder="🐾" maxLength={4} />
        {errors.emoji && <span className="field-error">Requerido</span>}
      </div>
      <div className="form-row">
        <label>Nombre</label>
        <input {...register('name', { required: true })} placeholder="Nombre del producto" />
        {errors.name && <span className="field-error">Requerido</span>}
      </div>
      <div className="form-row">
        <label>Categoría</label>
        <select {...register('category', { required: true })}>
          <option value="">Seleccionar...</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        {errors.category && <span className="field-error">Requerido</span>}
      </div>
      <div className="form-row">
        <label>Precio ($)</label>
        <input
          type="number"
          {...register('price', { required: true, min: 1, valueAsNumber: true })}
          placeholder="0"
        />
        {errors.price && <span className="field-error">Ingresa un precio válido</span>}
      </div>
      <div className="form-row">
        <label>Descripción</label>
        <textarea {...register('description')} rows={3} placeholder="Descripción breve del producto" />
      </div>
      <div className="modal-actions">
        <button type="button" className="btn-ghost" onClick={onCancel}>Cancelar</button>
        <button type="submit" className="btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Guardando...' : 'Guardar'}
        </button>
      </div>
    </form>
  )
}
