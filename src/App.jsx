import './App.css'
import { ContactForm } from './components/ContactForm'
import { ContactList } from './components/ContactList'
import { ProductsFilter } from './components/ProductsFilter'
import { ProductsTable } from './components/ProductsTable'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto space-y-12">
        <section>
          <h1 className="text-3xl font-bold mb-6">Redux Entity Adapter Homework</h1>
          
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Level 1: Contact Manager (State Mechanic)</h2>
            <div className="space-y-6">
              <ContactForm />
              <ContactList />
            </div>
          </div>
        </section>

        <section>
          <div>
            <h2 className="text-2xl font-semibold mb-4">Level 2: Smart Product Filter (Optimization Engineer)</h2>
            <div className="space-y-6">
              <ProductsFilter />
              <ProductsTable />
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default App
