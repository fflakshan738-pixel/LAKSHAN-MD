import { defineCommand } from '../_shared/defineCommand.js'
import { executeCommand } from '../../services/actions/index.js'

export default defineCommand({
  "name": "demote",
  "aliases": [],
  "description": "Demote selected group admins",
  "category": "group",
  "usage": "<@user>",
  "permission": "admin",
  "cooldown": 3
}, context => executeCommand('demote', context))
