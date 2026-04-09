- virtualisation
 - how we can share cpu/disk resources using techs such as hypervisor
 - techs like hypervisor are now part of major operating systems
 - aws, google make it possible to share cpu/disk resources via virtualisation
 - when we get instances such as Ec2 in aws, we actually are using
  a  virtual machine that shares common hardware with other users as well
  - virtual machine will look as if a completely private hardware with OS reserved for us. 

- in a single machine running multiple apps, with different dependencies is always a challenge.
- if app A requires node version 18 and B requires node version 20, it
 becomes hard to co exist. 
 
 - Containarisation solves this problem. Where we will have all deps, including the os, libraries that needs to run inside the container.

 - Docker is a popular containerisation solution. 

 - An image is a template / recipe that is used to build a container.
 - container is a running / living menifestation of an image. 

 - We learnt about network inside docker, where multiple containers can join and talk to each other. Containers in same network can talk to each other. 


 