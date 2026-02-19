export interface Task {
  id: string
  name: string
  description: string
  deadline: string
  assignee: string
  priority: 'Low' | 'Medium' | 'High' | 'Very Important'
  state: string
}

export interface State {
  id: string
  name: string
  color: string
}
