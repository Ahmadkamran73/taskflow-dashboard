<template>
  <div class="home">
    <!-- Hero Section -->
    <div class="hero-section">
      <h1>Welcome to TaskFlow Dashboard</h1>
      <p class="hero-subtitle">Organize your tasks, boost your productivity</p>
      <div class="hero-actions">
        <router-link to="/login" class="btn-primary">Get Started</router-link>
        <router-link to="/register" class="btn-secondary">Sign Up</router-link>
      </div>
    </div>

    <!-- Features Section -->
    <div class="features-section">
      <h2>Features</h2>
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">📋</div>
          <h3>Task Management</h3>
          <p>Create, edit, and organize your tasks with ease. Keep track of all your important activities in one place.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">📊</div>
          <h3>Progress Tracking</h3>
          <p>Monitor your progress with real-time statistics. See how much you've accomplished at a glance.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🔐</div>
          <h3>Secure Authentication</h3>
          <p>Your data is safe with our secure login and registration system. Your tasks are private and protected.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">📱</div>
          <h3>Responsive Design</h3>
          <p>Access your tasks from any device. Our responsive design works perfectly on desktop, tablet, and mobile.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">⚡</div>
          <h3>Real-time Updates</h3>
          <p>See your tasks update in real-time. No need to refresh the page to see your latest changes.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🎯</div>
          <h3>Smart Organization</h3>
          <p>Organize tasks by status, due date, and priority. Stay focused on what matters most.</p>
        </div>
      </div>
    </div>

    <!-- Call to Action Section -->
    <div class="cta-section">
      <h2>Ready to Get Started?</h2>
      <p>Join thousands of users who are already boosting their productivity with TaskFlow Dashboard</p>
      <div class="cta-actions">
        <router-link to="/register" class="btn-primary">Create Free Account</router-link>
        <router-link to="/login" class="btn-secondary">Sign In</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
// Landing page component
</script>

<style scoped>
.home {
  min-height: 100vh;
  width: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  flex-direction: column;
}

/* Hero Section */
.hero-section {
  text-align: center;
  padding: 80px 20px;
  max-width: 800px;
  margin: 0 auto;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.hero-section h1 {
  font-size: 3.5rem;
  margin: 0 0 20px 0;
  font-weight: bold;
  line-height: 1.2;
}

.hero-subtitle {
  font-size: 1.3rem;
  margin: 0 0 40px 0;
  opacity: 0.9;
  line-height: 1.6;
}

.hero-actions {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-primary, .btn-secondary {
  padding: 15px 30px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 500;
  font-size: 1.1rem;
  transition: all 0.3s;
  display: inline-block;
}

.btn-primary {
  background: #007bff;
  color: white;
}

.btn-secondary {
  background: transparent;
  color: white;
  border: 2px solid white;
}

.btn-primary:hover {
  background: #0056b3;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
}

/* Features Section */
.features-section {
  background: white;
  color: #2c3e50;
  padding: 80px 20px;
  width: 100%;
}

.features-section h2 {
  text-align: center;
  font-size: 2.5rem;
  margin: 0 0 60px 0;
  color: #2c3e50;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;
}

.feature-card {
  text-align: center;
  padding: 40px 30px;
  background: #f8f9fa;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 20px;
  display: block;
}

.feature-card h3 {
  font-size: 1.5rem;
  margin: 0 0 15px 0;
  color: #2c3e50;
}

.feature-card p {
  color: #666;
  line-height: 1.6;
  margin: 0;
  font-size: 1rem;
}

/* Call to Action Section */
.cta-section {
  background: #2c3e50;
  color: white;
  padding: 80px 20px;
  text-align: center;
}

.cta-section h2 {
  font-size: 2.5rem;
  margin: 0 0 20px 0;
}

.cta-section p {
  font-size: 1.2rem;
  margin: 0 0 40px 0;
  opacity: 0.9;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.cta-actions {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero-section h1 {
    font-size: 2.5rem;
  }
  
  .hero-actions, .cta-actions {
    flex-direction: column;
    align-items: center;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
  
  .features-section h2, .cta-section h2 {
    font-size: 2rem;
  }
}
</style> 