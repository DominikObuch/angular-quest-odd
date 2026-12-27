import { Component } from '@angular/core';
import { TeamMember } from '../../core/models/team-member.model';

@Component({
  imports: [],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  public teamName = 'Odd team';
  public teamGitHubUrl = 'https://github.com/DominikObuch/angular-quest-odd';
  public teamMembers: TeamMember[] = [
    { name: 'Kiryl', githubUrl: 'https://github.com/Tserpilouski' },
    { name: 'Dominik', githubUrl: 'https://github.com/DominikObuch' },
  ];
  public year = new Date().getFullYear();
  public courseUrl = 'https://rs.school/courses/angular';
  public courseName = `Angular ${this.year}`;
}
