import { mount } from '@cypress/react';
import RealtimeChart from '../../src/components/RealtimeChart';
import { fetchRealtimeData } from '../../src/services/api';

describe('Realtime Data Updates', () => {
  beforeEach(() => {
    cy.intercept('GET', '/api/realtime', { fixture: 'realtimeData.json' }).as('getRealtimeData');
  });

  it('should display real-time data correctly', () => {
    mount(<RealtimeChart />);

    cy.wait('@getRealtimeData');

    cy.get('.realtime-chart').should('exist');
    cy.get('.trend-item').should('have.length.greaterThan', 0);
  });

  it('should update the chart when new data is received', () => {
    mount(<RealtimeChart />);

    cy.wait('@getRealtimeData');

    cy.intercept('GET', '/api/realtime', { fixture: 'realtimeDataUpdated.json' }).as('getUpdatedRealtimeData');

    // Simulate receiving new data
    cy.wait('@getUpdatedRealtimeData');

    cy.get('.trend-item').should('have.length.greaterThan', 0);
    cy.get('.trend-item').first().should('contain', 'Updated Trend');
  });
});