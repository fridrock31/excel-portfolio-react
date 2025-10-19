import React, { useState, useMemo, useCallback } from 'react';
import { Container, Row, Col, Card, Button, Badge, Modal, ProgressBar, Tabs, Tab } from 'react-bootstrap';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { FileSpreadsheet, Download, TrendingUp, Users, Target, Award } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles/home.css';

interface ExcelProject {
  id: number;
  name: string;
  description: string;
  category: string;
  status: 'completed' | 'in-progress' | 'planned';
  metrics: {
    rows: number;
    columns: number;
    formulas: number;
  };
  performance: number;
  tags: string[];
  thumbnail?: string;
}

interface DashboardStats {
  totalProjects: number;
  completedProjects: number;
  totalRows: number;
  totalFormulas: number;
}

const EXCEL_PROJECTS: ExcelProject[] = [
  {
    id: 1,
    name: 'Sales Analytics Dashboard',
    description: 'Comprehensive sales tracking with real-time metrics and forecasting models',
    category: 'Analytics',
    status: 'completed',
    metrics: { rows: 5000, columns: 25, formulas: 150 },
    performance: 95,
    tags: ['Sales', 'Analytics', 'Dashboard', 'Real-time'],
  },
  {
    id: 2,
    name: 'Financial Planning Model',
    description: 'Advanced financial forecasting with scenario analysis and sensitivity testing',
    category: 'Finance',
    status: 'completed',
    metrics: { rows: 3000, columns: 18, formulas: 200 },
    performance: 92,
    tags: ['Finance', 'Forecasting', 'Modeling', 'Analysis'],
  },
  {
    id: 3,
    name: 'Inventory Management System',
    description: 'Multi-warehouse inventory tracking with automated reorder points',
    category: 'Operations',
    status: 'in-progress',
    metrics: { rows: 8000, columns: 32, formulas: 180 },
    performance: 88,
    tags: ['Inventory', 'Operations', 'Automation', 'Tracking'],
  },
  {
    id: 4,
    name: 'HR Analytics Suite',
    description: 'Employee metrics, turnover analysis, and workforce planning tools',
    category: 'HR',
    status: 'completed',
    metrics: { rows: 2500, columns: 20, formulas: 120 },
    performance: 90,
    tags: ['HR', 'Analytics', 'Workforce', 'Planning'],
  },
  {
    id: 5,
    name: 'Budget Allocation Tool',
    description: 'Dynamic budget distribution with constraint optimization algorithms',
    category: 'Finance',
    status: 'planned',
    metrics: { rows: 4000, columns: 28, formulas: 160 },
    performance: 85,
    tags: ['Budget', 'Optimization', 'Finance', 'Planning'],
  },
];

const CHART_DATA = [
  { name: 'Jan', value: 4000, target: 3500 },
  { name: 'Feb', value: 3000, target: 3200 },
  { name: 'Mar', value: 2000, target: 2800 },
  { name: 'Apr', value: 2780, target: 3100 },
  { name: 'May', value: 1890, target: 2900 },
  { name: 'Jun', value: 2390, target: 3300 },
];

const CATEGORY_DATA = [
  { name: 'Analytics', value: 35 },
  { name: 'Finance', value: 25 },
  { name: 'Operations', value: 20 },
  { name: 'HR', value: 20 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<ExcelProject | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'name' | 'performance' | 'rows'>('name');

  // Memoized calculations for performance
  const stats = useMemo<DashboardStats>(() => {
    return {
      totalProjects: EXCEL_PROJECTS.length,
      completedProjects: EXCEL_PROJECTS.filter(p => p.status === 'completed').length,
      totalRows: EXCEL_PROJECTS.reduce((sum, p) => sum + p.metrics.rows, 0),
      totalFormulas: EXCEL_PROJECTS.reduce((sum, p) => sum + p.metrics.formulas, 0),
    };
  }, []);

  // Filtered and sorted projects
  const filteredProjects = useMemo(() => {
    let filtered = EXCEL_PROJECTS;
    
    if (filterCategory) {
      filtered = filtered.filter(p => p.category === filterCategory);
    }

    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'performance':
          return b.performance - a.performance;
        case 'rows':
          return b.metrics.rows - a.metrics.rows;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });
  }, [filterCategory, sortBy]);

  // Get unique categories
  const categories = useMemo(() => {
    return Array.from(new Set(EXCEL_PROJECTS.map(p => p.category)));
  }, []);

  // Handle project selection
  const handleSelectProject = useCallback((project: ExcelProject) => {
    setSelectedProject(project);
    setShowModal(true);
  }, []);

  // Handle modal close
  const handleCloseModal = useCallback(() => {
    setShowModal(false);
    setTimeout(() => setSelectedProject(null), 300);
  }, []);

  // Download project handler
  const handleDownloadProject = useCallback((projectId: number) => {
    const project = EXCEL_PROJECTS.find(p => p.id === projectId);
    if (project) {
      alert(`Downloading ${project.name}...`);
      // In a real app, this would trigger an actual file download
    }
  }, []);

  return (
    <div className="home-container">
      {/* Header Section */}
      <header className="header-section bg-gradient">
        <Container className="py-5">
          <Row className="align-items-center">
            <Col lg={8}>
              <div className="header-content">
                <h1 className="display-4 fw-bold mb-3">Excel Portfolio</h1>
                <p className="lead text-muted mb-4">
                  Advanced spreadsheet solutions featuring complex formulas, real-time analytics, and intelligent automation
                </p>
                <div className="d-flex gap-3">
                  <Button variant="primary" size="lg" className="btn-custom">
                    <FileSpreadsheet className="me-2" size={20} />
                    Explore Projects
                  </Button>
                  <Button variant="outline-primary" size="lg" className="btn-custom">
                    <Download className="me-2" size={20} />
                    Download All
                  </Button>
                </div>
              </div>
            </Col>
            <Col lg={4} className="text-center">
              <div className="icon-showcase">
                <FileSpreadsheet size={120} className="text-primary opacity-10" />
              </div>
            </Col>
          </Row>
        </Container>
      </header>

      {/* Statistics Section */}
      <section className="stats-section py-5 bg-light">
        <Container>
          <Row className="g-4">
            <Col md={3} sm={6}>
              <Card className="stat-card border-0 shadow-sm h-100">
                <Card.Body className="text-center">
                  <div className="stat-icon mb-3">
                    <Target size={40} className="text-primary" />
                  </div>
                  <h3 className="stat-value">{stats.totalProjects}</h3>
                  <p className="stat-label text-muted">Total Projects</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} sm={6}>
              <Card className="stat-card border-0 shadow-sm h-100">
                <Card.Body className="text-center">
                  <div className="stat-icon mb-3">
                    <Award size={40} className="text-success" />
                  </div>
                  <h3 className="stat-value">{stats.completedProjects}</h3>
                  <p className="stat-label text-muted">Completed</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} sm={6}>
              <Card className="stat-card border-0 shadow-sm h-100">
                <Card.Body className="text-center">
                  <div className="stat-icon mb-3">
                    <TrendingUp size={40} className="text-info" />
                  </div>
                  <h3 className="stat-value">{(stats.totalRows / 1000).toFixed(1)}K</h3>
                  <p className="stat-label text-muted">Total Rows</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} sm={6}>
              <Card className="stat-card border-0 shadow-sm h-100">
                <Card.Body className="text-center">
                  <div className="stat-icon mb-3">
                    <Users size={40} className="text-warning" />
                  </div>
                  <h3 className="stat-value">{stats.totalFormulas}</h3>
                  <p className="stat-label text-muted">Formulas</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Analytics Section */}
      <section className="analytics-section py-5">
        <Container>
          <h2 className="mb-5 fw-bold">Performance Analytics</h2>
          <Row className="g-4">
            <Col lg={6}>
              <Card className="border-0 shadow-sm">
                <Card.Header className="bg-white border-bottom">
                  <Card.Title className="mb-0">Trend Analysis</Card.Title>
                </Card.Header>
                <Card.Body>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={CHART_DATA}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="value" stroke="#0088FE" strokeWidth={2} />
                      <Line type="monotone" dataKey="target" stroke="#00C49F" strokeWidth={2} strokeDasharray="5 5" />
                    </LineChart>
                  </ResponsiveContainer>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={6}>
              <Card className="border-0 shadow-sm">
                <Card.Header className="bg-white border-bottom">
                  <Card.Title className="mb-0">Category Distribution</Card.Title>
                </Card.Header>
                <Card.Body>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={CATEGORY_DATA}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {CATEGORY_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Projects Section */}
      <section className="projects-section py-5 bg-light">
        <Container>
          <h2 className="mb-4 fw-bold">Excel Projects</h2>
          
          {/* Filter and Sort Controls */}
          <Row className="mb-4 g-3">
            <Col md={6}>
              <div className="filter-group">
                <label className="form-label fw-bold mb-2">Filter by Category</label>
                <div className="d-flex gap-2 flex-wrap">
                  <Button
                    variant={filterCategory === null ? 'primary' : 'outline-primary'}
                    size="sm"
                    onClick={() => setFilterCategory(null)}
                  >
                    All
                  </Button>
                  {categories.map(cat => (
                    <Button
                      key={cat}
                      variant={filterCategory === cat ? 'primary' : 'outline-primary'}
                      size="sm"
                      onClick={() => setFilterCategory(cat)}
                    >
                      {cat}
                    </Button>
                  ))}
                </div>
              </div>
            </Col>
            <Col md={6}>
              <div className="sort-group">
                <label className="form-label fw-bold mb-2">Sort by</label>
                <select
                  className="form-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'name' | 'performance' | 'rows')}
                >
                  <option value="name">Name (A-Z)</option>
                  <option value="performance">Performance (High-Low)</option>
                  <option value="rows">Data Size (Large-Small)</option>
                </select>
              </div>
            </Col>
          </Row>

          {/* Projects Grid */}
          <Row className="g-4">
            {filteredProjects.map(project => (
              <Col lg={4} md={6} key={project.id}>
                <Card className="project-card border-0 shadow-sm h-100 transition-transform">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <Card.Title className="mb-0">{project.name}</Card.Title>
                      <Badge bg={
                        project.status === 'completed' ? 'success' :
                        project.status === 'in-progress' ? 'warning' :
                        'secondary'
                      }>
                        {project.status}
                      </Badge>
                    </div>
                    
                    <p className="text-muted small mb-3">{project.description}</p>
                    
                    <div className="metrics-section mb-3">
                      <div className="metric-row d-flex justify-content-between mb-2">
                        <span className="text-muted">Rows:</span>
                        <strong>{project.metrics.rows.toLocaleString()}</strong>
                      </div>
                      <div className="metric-row d-flex justify-content-between mb-2">
                        <span className="text-muted">Columns:</span>
                        <strong>{project.metrics.columns}</strong>
                      </div>
                      <div className="metric-row d-flex justify-content-between mb-3">
                        <span className="text-muted">Formulas:</span>
                        <strong>{project.metrics.formulas}</strong>
                      </div>
                    </div>

                    <div className="performance-section mb-3">
                      <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted small">Performance Score</span>
                        <strong className="text-primary">{project.performance}%</strong>
                      </div>
                      <ProgressBar
                        now={project.performance}
                        variant={project.performance >= 90 ? 'success' : project.performance >= 80 ? 'info' : 'warning'}
                        className="performance-bar"
                      />
                    </div>

                    <div className="tags-section mb-3">
                      {project.tags.slice(0, 2).map(tag => (
                        <Badge key={tag} bg="light" text="dark" className="me-2 mb-2">
                          {tag}
                        </Badge>
                      ))}
                      {project.tags.length > 2 && (
                        <Badge bg="light" text="dark" className="mb-2">
                          +{project.tags.length - 2}
                        </Badge>
                      )}
                    </div>

                    <div className="d-grid gap-2">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleSelectProject(project)}
                      >
                        View Details
                      </Button>
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => handleDownloadProject(project.id)}
                      >
                        <Download size={16} className="me-2" />
                        Download
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Project Details Modal */}
      <Modal show={showModal} onHide={handleCloseModal} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>{selectedProject?.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedProject && (
            <div>
              <p className="text-muted mb-3">{selectedProject.description}</p>
              
              <h6 className="fw-bold mb-3">Project Metrics</h6>
              <Row className="mb-4">
                <Col md={6}>
                  <div className="metric-detail mb-3">
                    <span className="text-muted">Total Rows:</span>
                    <h5 className="mb-0">{selectedProject.metrics.rows.toLocaleString()}</h5>
                  </div>
                  <div className="metric-detail">
                    <span className="text-muted">Columns:</span>
                    <h5 className="mb-0">{selectedProject.metrics.columns}</h5>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="metric-detail mb-3">
                    <span className="text-muted">Complex Formulas:</span>
                    <h5 className="mb-0">{selectedProject.metrics.formulas}</h5>
                  </div>
                  <div className="metric-detail">
                    <span className="text-muted">Performance:</span>
                    <h5 className="mb-0">{selectedProject.performance}%</h5>
                  </div>
                </Col>
              </Row>

              <h6 className="fw-bold mb-3">Tags</h6>
              <div className="mb-4">
                {selectedProject.tags.map(tag => (
                  <Badge key={tag} bg="primary" className="me-2 mb-2">
                    {tag}
                  </Badge>
                ))}
              </div>

              <h6 className="fw-bold mb-3">Status</h6>
              <Badge bg={
                selectedProject.status === 'completed' ? 'success' :
                selectedProject.status === 'in-progress' ? 'warning' :
                'secondary'
              } className="mb-4">
                {selectedProject.status.charAt(0).toUpperCase() + selectedProject.status.slice(1)}
              </Badge>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              if (selectedProject) {
                handleDownloadProject(selectedProject.id);
              }
            }}
          >
            <Download size={16} className="me-2" />
            Download Project
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Footer Section */}
      <footer className="footer-section py-5 bg-dark text-white mt-5">
        <Container>
          <Row className="mb-4">
            <Col md={4} className="mb-4 mb-md-0">
              <h5 className="fw-bold mb-3">Excel Portfolio</h5>
              <p className="text-muted">Advanced spreadsheet solutions for modern business analytics and automation.</p>
            </Col>
            <Col md={4} className="mb-4 mb-md-0">
              <h5 className="fw-bold mb-3">Quick Links</h5>
              <ul className="list-unstyled">
                <li><a href="#" className="text-muted text-decoration-none">Projects</a></li>
                <li><a href="#" className="text-muted text-decoration-none">Analytics</a></li>
                <li><a href="#" className="text-muted text-decoration-none">Documentation</a></li>
              </ul>
            </Col>
            <Col md={4}>
              <h5 className="fw-bold mb-3">Contact</h5>
              <p className="text-muted">Email: portfolio@excel.com</p>
              <p className="text-muted">Phone: +1 (555) 123-4567</p>
            </Col>
          </Row>
          <hr className="bg-secondary" />
          <div className="text-center text-muted">
            <p>&copy; 2025 Excel Portfolio. All rights reserved. | Powered by React & Bootstrap</p>
          </div>
        </Container>
      </footer>
    </div>
  );
}

