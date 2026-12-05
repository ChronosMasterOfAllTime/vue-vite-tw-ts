Feature: Starter workspace flows

    Scenario: Search and create projects
        Given I open the home page
        When I click on the "nav-projects" element
        Then I should see heading "Projects"
        When I fill the "project-search" field with "Mobile"
        Then I should see text "Mobile onboarding"
        Then I should not see text "Northstar dashboard"
        When I fill the "project-search" field with ""
        When I click on the "project-create-toggle" element
        When I fill the "project-name" field with "Prototype workspace"
        When I click on the "create-project" element
        Then I should see text "Prototype workspace"

    Scenario: Open account settings and persist appearance
        Given I open the home page
        When I click on the "user-menu-trigger" element
        Then I should see text "explorer@example.com"
        When I click on the "menu-theme-dark" element
        Then The "app" element should have class "dark"
        When I click on the "user-settings" element
        Then I should see heading "Settings"
        When I click on the "settings-theme-light" element
        Then The "app" element should not have class "dark"
        When I fill the "profile-name" field with "Ada Lovelace"
        When I click on the "Save profile" button
        Then I should see text "Profile saved"
        Given I refresh the page
        Then The "app" element should not have class "dark"
        Then the account menu should show "Ada Lovelace"

    Scenario: Explore the assistant sample chat
        Given I open the home page
        When I click on the "assistant-launcher" element
        Then I should see heading "Assistant demo"
        When I click on the "assistant-chat-2" element
        Then I should see text "A retrospective works best"
        When I fill the "assistant-input" field with "Help me plan a project"
        When I click on the "assistant-send" element
        Then I should see text "A useful next step is to write down the outcome"
        When I click on the "assistant-close" element
        Then I should see the "assistant-launcher" element
