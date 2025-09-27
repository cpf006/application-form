import React from 'react';
import ApplicationLayout from './components/ApplicationLayout.jsx';
import ApplicationSection from './components/ApplicationSection.jsx';
import Fieldset from './components/Fieldset.jsx';
import Question from './components/Question.jsx';
import './styles/application.css';

const projectInfoQuestions = [
  {
    id: 'project-name',
    label: 'Project name (optional)',
    type: 'text',
    helperText: 'Be as detailed & specific as possible'
  },
  {
    id: 'project-description',
    label: 'Describe the scope of your project',
    type: 'textarea',
    helperText: 'Share the important details planners should know'
  },
  {
    id: 'changing-space',
    label: 'Are you changing use of an existing space?',
    type: 'radio',
    options: [
      { value: 'no-change', label: 'No change of use' },
      { value: 'temporary', label: 'Yes (temporary use)' },
      { value: 'new-use', label: 'Yes (new use)' }
    ]
  },
  {
    id: 'remodeling',
    label: 'Are you remodeling/adding to an existing space?',
    type: 'checkboxes',
    options: [
      { value: 'restaurant', label: 'New seating area' },
      { value: 'sidewalk', label: 'Sidewalk Cafe' },
      { value: 'bar', label: 'Bar change' },
      { value: 'bikeshare', label: 'Bike corral' }
    ]
  },
  {
    id: 'square-footage',
    label: 'Are you changing the square footage of the space?',
    type: 'grid',
    fields: [
      { name: 'current', label: 'Current square footage' },
      { name: 'proposed', label: 'Proposed square footage' }
    ]
  },
  {
    id: 'new-construction',
    label: 'Are you building new construction?',
    type: 'radio',
    options: [
      { value: 'no', label: 'No' },
      { value: 'yes', label: 'Yes' }
    ]
  }
];

function App() {
  return (
    <ApplicationLayout
      navItems={[
        'Contact & Property',
        'Project purpose',
        'Project information',
        'Environment',
        'Estimated fees',
        'Document',
        'Application review'
      ]}
      activeItem="Project information"
    >
      <ApplicationSection
        title="Project information"
        description="Answer these questions to help determine which approvals you need."
      >
        <Fieldset title="Project information">
          {projectInfoQuestions.map((question) => (
            <Question key={question.id} {...question} />
          ))}
        </Fieldset>
      </ApplicationSection>
    </ApplicationLayout>
  );
}

export default App;
