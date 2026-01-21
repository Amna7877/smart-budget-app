// src/lib/supabase.js
import { createClient } from '@supabase/supabase-js'

// Supabase connection - values will come from .env file
const supabaseUrl = 'https://your-project-id.supabase.co' // TEMPORARY - change later
const supabaseAnonKey = 'your-anon-key-here' // TEMPORARY - change later

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// ==================== AUTH FUNCTIONS ====================
export const auth = {
  // Sign up new user
  signUp: async (email, password, name) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name: name,
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
          }
        }
      })
      
      // Create user profile after signup
      if (data?.user && !error) {
        await profile.create(data.user.id, { name, email })
      }
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Sign in existing user
  signIn: async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Sign out user
  signOut: async () => {
    try {
      const { error } = await supabase.auth.signOut()
      return { error }
    } catch (error) {
      return { error }
    }
  },
  
  // Get current user
  getCurrentUser: async () => {
    try {
      const { data, error } = await supabase.auth.getUser()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Forgot password
  resetPassword: async (email) => {
    try {
      const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`
      })
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Demo login for testing
  demoLogin: async () => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: 'demo@smartbudget.com',
        password: 'demo123'
      })
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }
}

// ==================== TRANSACTION FUNCTIONS ====================
export const transactions = {
  // Get all transactions for user
  getAll: async (userId) => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Get recent transactions (last 10)
  getRecent: async (userId, limit = 10) => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(limit)
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Get transactions by type (income/expense)
  getByType: async (userId, type) => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .eq('user_id', userId)
        .eq('type', type)
        .order('created_at', { ascending: false })
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Get transactions by category
  getByCategory: async (userId, category) => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .eq('user_id', userId)
        .eq('category', category)
        .order('created_at', { ascending: false })
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Get monthly transactions
  getMonthly: async (userId, year, month) => {
    try {
      const startDate = new Date(year, month - 1, 1).toISOString()
      const endDate = new Date(year, month, 0).toISOString()
      
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .eq('user_id', userId)
        .gte('created_at', startDate)
        .lte('created_at', endDate)
        .order('created_at', { ascending: false })
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Create new transaction
  create: async (transaction) => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .insert([{
          ...transaction,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }])
        .select()
        .single()
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Update transaction
  update: async (id, updates) => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('id', id)
        .select()
        .single()
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Delete transaction
  delete: async (id) => {
    try {
      const { error } = await supabase
        .from('transactions')
        .delete()
        .eq('id', id)
      
      return { error }
    } catch (error) {
      return { error }
    }
  },
  
  // Get total income
  getTotalIncome: async (userId) => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('amount')
        .eq('user_id', userId)
        .eq('type', 'income')
      
      if (error) return { total: 0, error }
      
      const total = data.reduce((sum, item) => sum + parseFloat(item.amount), 0)
      return { total, error: null }
    } catch (error) {
      return { total: 0, error }
    }
  },
  
  // Get total expenses
  getTotalExpenses: async (userId) => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('amount')
        .eq('user_id', userId)
        .eq('type', 'expense')
      
      if (error) return { total: 0, error }
      
      const total = data.reduce((sum, item) => sum + parseFloat(item.amount), 0)
      return { total, error: null }
    } catch (error) {
      return { total: 0, error }
    }
  },
  
  // Get category summary
  getCategorySummary: async (userId) => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('category, amount')
        .eq('user_id', userId)
        .eq('type', 'expense')
      
      if (error) return { summary: {}, error }
      
      const summary = data.reduce((acc, item) => {
        const category = item.category || 'other'
        if (!acc[category]) {
          acc[category] = 0
        }
        acc[category] += parseFloat(item.amount)
        return acc
      }, {})
      
      return { summary, error: null }
    } catch (error) {
      return { summary: {}, error }
    }
  }
}

// ==================== PROFILE FUNCTIONS ====================
export const profile = {
  // Get user profile
  get: async (userId) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single()
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Update profile
  update: async (userId, updates) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('id', userId)
        .select()
        .single()
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Create profile (after signup)
  create: async (userId, userData) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .insert([{
          id: userId,
          name: userData.name,
          email: userData.email,
          currency: 'USD',
          monthly_budget: 2000,
          avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.email}`,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }])
        .select()
        .single()
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }
}

// ==================== BUDGET FUNCTIONS ====================
export const budgets = {
  // Get all budgets
  getAll: async (userId) => {
    try {
      const { data, error } = await supabase
        .from('budgets')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Create budget
  create: async (budget) => {
    try {
      const { data, error } = await supabase
        .from('budgets')
        .insert([{
          ...budget,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }])
        .select()
        .single()
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Update budget
  update: async (id, updates) => {
    try {
      const { data, error } = await supabase
        .from('budgets')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('id', id)
        .select()
        .single()
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Delete budget
  delete: async (id) => {
    try {
      const { error } = await supabase
        .from('budgets')
        .delete()
        .eq('id', id)
      
      return { error }
    } catch (error) {
      return { error }
    }
  },
  
  // Get budget by category
  getByCategory: async (userId, category) => {
    try {
      const { data, error } = await supabase
        .from('budgets')
        .select('*')
        .eq('user_id', userId)
        .eq('category', category)
        .single()
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }
}

// ==================== SAVINGS GOALS ====================
export const savings = {
  // Get all savings goals
  getAll: async (userId) => {
    try {
      const { data, error } = await supabase
        .from('savings_goals')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Create savings goal
  create: async (goal) => {
    try {
      const { data, error } = await supabase
        .from('savings_goals')
        .insert([{
          ...goal,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }])
        .select()
        .single()
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Update savings goal
  update: async (id, updates) => {
    try {
      const { data, error } = await supabase
        .from('savings_goals')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('id', id)
        .select()
        .single()
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Delete savings goal
  delete: async (id) => {
    try {
      const { error } = await supabase
        .from('savings_goals')
        .delete()
        .eq('id', id)
      
      return { error }
    } catch (error) {
      return { error }
    }
  },
  
  // Update current amount
  updateAmount: async (id, amount) => {
    try {
      const { data, error } = await supabase
        .from('savings_goals')
        .update({
          current_amount: amount,
          updated_at: new Date().toISOString()
        })
        .eq('id', id)
        .select()
        .single()
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }
}

// ==================== REAL-TIME SUBSCRIPTIONS ====================
export const subscribeToTransactions = (userId, callback) => {
  const subscription = supabase
    .channel('transactions-changes')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'transactions',
        filter: `user_id=eq.${userId}`
      },
      (payload) => {
        callback(payload)
      }
    )
    .subscribe()

  return subscription
}

// ==================== STORAGE FUNCTIONS ====================
export const storage = {
  // Upload receipt image
  uploadReceipt: async (file, userId, transactionId) => {
    try {
      const fileExt = file.name.split('.').pop()
      const fileName = `${userId}/${transactionId}.${fileExt}`
      
      const { data, error } = await supabase.storage
        .from('receipts')
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false
        })
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Get receipt URL
  getReceiptUrl: (fileName) => {
    const { data } = supabase.storage
      .from('receipts')
      .getPublicUrl(fileName)
    
    return data?.publicUrl || null
  },
  
  // Delete receipt
  deleteReceipt: async (fileName) => {
    try {
      const { data, error } = await supabase.storage
        .from('receipts')
        .remove([fileName])
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }
}

// ==================== HELPER FUNCTIONS ====================
export const helpers = {
  // Get financial summary
  getFinancialSummary: async (userId) => {
    try {
      const [incomeRes, expenseRes] = await Promise.all([
        transactions.getTotalIncome(userId),
        transactions.getTotalExpenses(userId)
      ])
      
      const totalIncome = incomeRes.total || 0
      const totalExpenses = expenseRes.total || 0
      const balance = totalIncome - totalExpenses
      const savingsPercentage = totalIncome > 0 ? 
        ((totalIncome - totalExpenses) / totalIncome * 100) : 0
      
      return {
        income: totalIncome,
        expenses: totalExpenses,
        balance: balance,
        savingsPercentage: savingsPercentage,
        error: incomeRes.error || expenseRes.error
      }
    } catch (error) {
      return {
        income: 0,
        expenses: 0,
        balance: 0,
        savingsPercentage: 0,
        error: error.message
      }
    }
  },
  
  // Get monthly summary
  getMonthlySummary: async (userId, year, month) => {
    try {
      const { data: monthlyTransactions, error } = await transactions.getMonthly(userId, year, month)
      
      if (error) {
        return { summary: null, error }
      }
      
      const income = monthlyTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + parseFloat(t.amount), 0)
      
      const expenses = monthlyTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + parseFloat(t.amount), 0)
      
      const categories = monthlyTransactions
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => {
          const category = t.category || 'other'
          if (!acc[category]) acc[category] = 0
          acc[category] += parseFloat(t.amount)
          return acc
        }, {})
      
      return {
        summary: {
          income,
          expenses,
          balance: income - expenses,
          categories,
          transactionCount: monthlyTransactions.length
        },
        error: null
      }
    } catch (error) {
      return { summary: null, error: error.message }
    }
  }
}

// ==================== DEMO DATA FUNCTIONS ====================
export const demo = {
  // Create demo transactions for new users
  setupDemoData: async (userId) => {
    const demoTransactions = [
      {
        user_id: userId,
        description: 'Monthly Salary',
        amount: 4000,
        type: 'income',
        category: 'salary',
        created_at: new Date().toISOString()
      },
      {
        user_id: userId,
        description: 'Freelance Project',
        amount: 800,
        type: 'income',
        category: 'freelance',
        created_at: new Date(Date.now() - 86400000 * 5).toISOString()
      },
      {
        user_id: userId,
        description: 'Groceries',
        amount: 320,
        type: 'expense',
        category: 'food',
        created_at: new Date(Date.now() - 86400000 * 2).toISOString()
      },
      {
        user_id: userId,
        description: 'Rent Payment',
        amount: 1200,
        type: 'expense',
        category: 'rent',
        created_at: new Date(Date.now() - 86400000 * 10).toISOString()
      },
      {
        user_id: userId,
        description: 'Internet Bill',
        amount: 60,
        type: 'expense',
        category: 'utilities',
        created_at: new Date(Date.now() - 86400000 * 7).toISOString()
      },
      {
        user_id: userId,
        description: 'Transportation',
        amount: 150,
        type: 'expense',
        category: 'transport',
        created_at: new Date(Date.now() - 86400000 * 3).toISOString()
      },
      {
        user_id: userId,
        description: 'Movie Tickets',
        amount: 40,
        type: 'expense',
        category: 'entertainment',
        created_at: new Date(Date.now() - 86400000 * 1).toISOString()
      }
    ]
    
    try {
      for (const transaction of demoTransactions) {
        await transactions.create(transaction)
      }
      
      // Create demo budgets
      const demoBudgets = [
        {
          user_id: userId,
          category: 'food',
          amount: 400,
          period: 'monthly'
        },
        {
          user_id: userId,
          category: 'rent',
          amount: 1200,
          period: 'monthly'
        },
        {
          user_id: userId,
          category: 'transport',
          amount: 200,
          period: 'monthly'
        }
      ]
      
      for (const budget of demoBudgets) {
        await budgets.create(budget)
      }
      
      // Create demo savings goal
      await savings.create({
        user_id: userId,
        name: 'Vacation Fund',
        target_amount: 2000,
        current_amount: 500,
        target_date: new Date(Date.now() + 86400000 * 90).toISOString(),
        color: '#4CAF50',
        icon: '🏖️'
      })
      
      return { success: true, error: null }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }
}

// Export default client
export default supabase;